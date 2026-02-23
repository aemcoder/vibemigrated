import { toClassName } from '../../scripts/aem.js';

export default async function decorate(block) {
  // build tablist
  const tablist = document.createElement('div');
  tablist.className = 'tabs-list';
  tablist.setAttribute('role', 'tablist');

  // Each block child (row) = one tab: [tab-label | tab-content]
  const rows = [...block.children];
  rows.forEach((row, i) => {
    const cols = [...row.children];
    const labelCol = cols[0]; // first column = tab label text
    const contentCol = cols[1]; // second column = avatar + name + role

    const id = toClassName(labelCol.textContent.trim());

    // Extract avatar info from content column
    const img = contentCol ? contentCol.querySelector('img') : null;
    const paragraphs = contentCol ? contentCol.querySelectorAll('p') : [];
    let name = '';
    let role = '';

    paragraphs.forEach((p) => {
      if (p.querySelector('img')) return;
      if (p.querySelector('strong')) {
        name = p.querySelector('strong').textContent;
      } else if (p.textContent.trim()) {
        role = p.textContent.trim();
      }
    });

    const imgSrc = img ? img.getAttribute('src') : '';
    const imgAlt = img ? img.getAttribute('alt') : '';

    // Build tab button with avatar
    const button = document.createElement('button');
    button.className = 'tabs-tab';
    button.id = `tab-${id}`;
    button.innerHTML = `
      <div class="tabs-tab-content">
        <div class="tabs-tab-avatar">
          <img src="${imgSrc}" alt="${imgAlt}" loading="lazy">
        </div>
        <div class="tabs-tab-info">
          <div class="tabs-tab-name">${name}</div>
          <div class="tabs-tab-role">${role}</div>
        </div>
      </div>
    `;
    button.setAttribute('aria-controls', `tabpanel-${id}`);
    button.setAttribute('aria-selected', !i);
    button.setAttribute('role', 'tab');
    button.setAttribute('type', 'button');
    button.addEventListener('click', () => {
      tablist.querySelectorAll('button').forEach((btn) => {
        btn.setAttribute('aria-selected', false);
      });
      button.setAttribute('aria-selected', true);
    });
    tablist.append(button);

    // Remove the original row entirely (we only show the tab buttons)
    row.remove();
  });

  block.prepend(tablist);
}
