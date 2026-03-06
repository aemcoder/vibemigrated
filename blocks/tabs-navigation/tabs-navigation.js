export default function decorate(block) {
  const rows = [...block.children];
  const tabList = document.createElement('div');
  tabList.className = 'tabs-navigation-list';
  tabList.setAttribute('role', 'tablist');
  tabList.setAttribute('aria-label', 'Testimonials');

  rows.forEach((row, index) => {
    const cols = [...row.children];
    const imgCol = cols[0];
    const textCol = cols[1];

    // Create tab button
    const button = document.createElement('button');
    button.className = 'tabs-navigation-tab';
    button.setAttribute('role', 'tab');
    button.setAttribute('id', `tab-${index}`);
    button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    button.setAttribute('aria-controls', `tabpanel-${index}`);
    button.setAttribute('tabindex', index === 0 ? '0' : '-1');

    // Build inner content
    const inner = document.createElement('div');
    inner.className = 'tabs-navigation-tab-inner';

    // Avatar wrapper
    const avatarWrapper = document.createElement('div');
    avatarWrapper.className = 'tabs-navigation-avatar';
    const img = imgCol.querySelector('img');
    if (img) {
      img.setAttribute('width', '48');
      img.setAttribute('height', '48');
      img.setAttribute('loading', 'lazy');
      avatarWrapper.appendChild(img);
    }

    // Text wrapper
    const textWrapper = document.createElement('div');
    textWrapper.className = 'tabs-navigation-text';
    const paragraphs = textCol.querySelectorAll('p');
    paragraphs.forEach((p, pIdx) => {
      const div = document.createElement('div');
      div.className = pIdx === 0 ? 'tabs-navigation-name' : 'tabs-navigation-role';
      div.innerHTML = p.innerHTML;
      textWrapper.appendChild(div);
    });

    inner.appendChild(avatarWrapper);
    inner.appendChild(textWrapper);
    button.appendChild(inner);

    // Keyboard navigation
    button.addEventListener('click', () => {
      tabList.querySelectorAll('.tabs-navigation-tab').forEach((tab) => {
        tab.setAttribute('aria-selected', 'false');
        tab.setAttribute('tabindex', '-1');
      });
      button.setAttribute('aria-selected', 'true');
      button.setAttribute('tabindex', '0');
    });

    button.addEventListener('keydown', (e) => {
      const tabs = [...tabList.querySelectorAll('.tabs-navigation-tab')];
      const currentIndex = tabs.indexOf(button);
      let newIndex;

      if (e.key === 'ArrowRight') {
        newIndex = (currentIndex + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft') {
        newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        newIndex = 0;
      } else if (e.key === 'End') {
        newIndex = tabs.length - 1;
      }

      if (newIndex !== undefined) {
        e.preventDefault();
        tabs[newIndex].click();
        tabs[newIndex].focus();
      }
    });

    tabList.appendChild(button);
    row.remove();
  });

  block.appendChild(tabList);
}
