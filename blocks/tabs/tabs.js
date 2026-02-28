export default function decorate(block) {
  const rows = [...block.children];
  const tabList = document.createElement('div');
  tabList.className = 'tabs-list';
  tabList.setAttribute('role', 'tablist');
  tabList.setAttribute('aria-label', 'Testimonials');

  rows.forEach((row, index) => {
    const cols = [...row.children];
    const imgCol = cols[0];
    const textCol = cols[1];

    // Create tab button
    const button = document.createElement('button');
    button.className = 'tabs-tab';
    button.setAttribute('role', 'tab');
    button.setAttribute('id', `tab-${index}`);
    button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    button.setAttribute('tabindex', index === 0 ? '0' : '-1');

    // Build avatar + text layout
    const inner = document.createElement('div');
    inner.className = 'tabs-tab-inner';

    // Avatar
    const avatarWrapper = document.createElement('div');
    avatarWrapper.className = 'tabs-avatar';
    const pic = imgCol.querySelector('picture');
    if (pic) {
      avatarWrapper.appendChild(pic);
    }

    // Text content
    const textWrapper = document.createElement('div');
    textWrapper.className = 'tabs-tab-text';
    const paragraphs = textCol.querySelectorAll('p');
    paragraphs.forEach((p) => {
      const cloned = p.cloneNode(true);
      textWrapper.appendChild(cloned);
    });

    inner.appendChild(avatarWrapper);
    inner.appendChild(textWrapper);
    button.appendChild(inner);
    tabList.appendChild(button);
  });

  block.textContent = '';
  block.appendChild(tabList);
}
