export default function decorate(block) {
  // Create tab list container
  const tabList = document.createElement('div');
  tabList.className = 'tabs-list';
  tabList.setAttribute('role', 'tablist');
  tabList.setAttribute('aria-label', 'Testimonials');

  // Create panels container
  const tabPanels = document.createElement('div');
  tabPanels.className = 'tabs-panels';

  const rows = [...block.children];

  rows.forEach((row, index) => {
    const cols = [...row.children];
    const labelCol = cols[0];
    const contentCol = cols[1];

    // Create tab button
    const tab = document.createElement('button');
    tab.className = 'tabs-tab';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    tab.setAttribute('tabindex', index === 0 ? '0' : '-1');
    tab.id = `tab-${index}`;
    tab.setAttribute('aria-controls', `tabpanel-${index}`);

    // Build tab content with avatar + text
    const tabContent = document.createElement('div');
    tabContent.className = 'tabs-tab-content';

    // Extract avatar image
    const img = labelCol.querySelector('img');
    if (img) {
      const avatar = document.createElement('div');
      avatar.className = 'tabs-avatar';
      const clonedImg = img.cloneNode(true);
      clonedImg.removeAttribute('class');
      avatar.appendChild(clonedImg);
      tabContent.appendChild(avatar);
    }

    // Extract text info
    const textWrapper = document.createElement('div');
    textWrapper.className = 'tabs-tab-text';

    const strong = labelCol.querySelector('strong');
    if (strong) {
      const nameEl = document.createElement('div');
      nameEl.className = 'tabs-tab-name';
      nameEl.textContent = strong.textContent;
      textWrapper.appendChild(nameEl);
    }

    // Get the role/subtitle text (text after <br> or remaining text node)
    const paragraph = labelCol.querySelector('p');
    if (paragraph) {
      const brEl = paragraph.querySelector('br');
      if (brEl && brEl.nextSibling) {
        const roleText = brEl.nextSibling.textContent.trim();
        if (roleText) {
          const roleEl = document.createElement('div');
          roleEl.className = 'tabs-tab-role';
          roleEl.textContent = roleText;
          textWrapper.appendChild(roleEl);
        }
      }
    }

    tabContent.appendChild(textWrapper);
    tab.appendChild(tabContent);
    tabList.appendChild(tab);

    // Create panel
    const panel = document.createElement('div');
    panel.className = 'tabs-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.id = `tabpanel-${index}`;
    panel.setAttribute('aria-labelledby', `tab-${index}`);
    if (contentCol) {
      panel.innerHTML = contentCol.innerHTML;
    }
    panel.setAttribute('hidden', '');
    tabPanels.appendChild(panel);

    // Click handler
    tab.addEventListener('click', () => {
      tabList.querySelectorAll('.tabs-tab').forEach((t) => {
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
        t.classList.remove('tabs-tab--active');
      });
      tabPanels.querySelectorAll('.tabs-panel').forEach((p) => {
        p.setAttribute('hidden', '');
      });
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');
      tab.classList.add('tabs-tab--active');
      panel.removeAttribute('hidden');
    });

    // Set initial active
    if (index === 0) {
      tab.classList.add('tabs-tab--active');
    }
  });

  // Keyboard navigation
  tabList.addEventListener('keydown', (e) => {
    const tabs = [...tabList.querySelectorAll('.tabs-tab')];
    const currentIndex = tabs.indexOf(document.activeElement);
    let newIndex = currentIndex;

    if (e.key === 'ArrowRight') {
      newIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      newIndex = 0;
    } else if (e.key === 'End') {
      newIndex = tabs.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    tabs[newIndex].focus();
    tabs[newIndex].click();
  });

  block.textContent = '';
  block.appendChild(tabList);
  block.appendChild(tabPanels);
}
