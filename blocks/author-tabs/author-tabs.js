export default function decorate(block) {
  const rows = [...block.children];

  // Build tab data from rows
  const tabs = rows.map((row, index) => {
    const cols = [...row.children];
    const mainImage = cols[0]?.querySelector('img');
    const textCol = cols[1];
    const avatarImg = cols[2]?.querySelector('img');

    const name = textCol?.querySelector('h3')?.textContent || '';
    const role = textCol?.querySelector('p')?.textContent || '';
    const quote = textCol?.querySelectorAll('p')?.[1]?.textContent || '';

    return {
      mainImage, name, role, quote, avatarImg, index,
    };
  });

  // Clear original content
  block.textContent = '';

  // Create panels container
  const panelsContainer = document.createElement('div');
  panelsContainer.className = 'author-tabs-panels';

  tabs.forEach((tab, i) => {
    const panel = document.createElement('div');
    panel.className = `author-tabs-panel${i === 0 ? ' active' : ''}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('id', `author-tabpanel-${i}`);
    panel.setAttribute('aria-labelledby', `author-tab-${i}`);
    if (i !== 0) panel.setAttribute('hidden', '');

    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'author-tabs-image';
    if (tab.mainImage) imageWrapper.appendChild(tab.mainImage);

    const textWrapper = document.createElement('div');
    textWrapper.className = 'author-tabs-text';

    const nameEl = document.createElement('div');
    nameEl.className = 'author-tabs-name';
    nameEl.textContent = tab.name;

    const roleEl = document.createElement('div');
    roleEl.className = 'author-tabs-role';
    roleEl.textContent = tab.role;

    const quoteEl = document.createElement('p');
    quoteEl.className = 'author-tabs-quote';
    quoteEl.textContent = tab.quote;

    textWrapper.append(nameEl, roleEl, quoteEl);
    panel.append(imageWrapper, textWrapper);
    panelsContainer.appendChild(panel);
  });

  // Create tab navigation
  const tabNav = document.createElement('div');
  tabNav.className = 'author-tabs-nav';
  tabNav.setAttribute('role', 'tablist');
  tabNav.setAttribute('aria-label', 'Authors');

  tabs.forEach((tab, i) => {
    const button = document.createElement('button');
    button.className = `author-tabs-button${i === 0 ? ' active' : ''}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('id', `author-tab-${i}`);
    button.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    button.setAttribute('aria-controls', `author-tabpanel-${i}`);
    button.setAttribute('tabindex', i === 0 ? '0' : '-1');

    const avatarWrapper = document.createElement('div');
    avatarWrapper.className = 'author-tabs-avatar';
    if (tab.avatarImg) avatarWrapper.appendChild(tab.avatarImg);

    const infoWrapper = document.createElement('div');
    infoWrapper.className = 'author-tabs-button-info';

    const btnName = document.createElement('div');
    btnName.className = 'author-tabs-button-name';
    btnName.textContent = tab.name;

    const btnRole = document.createElement('div');
    btnRole.className = 'author-tabs-button-role';
    btnRole.textContent = tab.role;

    infoWrapper.append(btnName, btnRole);
    button.append(avatarWrapper, infoWrapper);
    tabNav.appendChild(button);

    // Tab switching
    button.addEventListener('click', () => {
      tabNav.querySelectorAll('.author-tabs-button').forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
        btn.setAttribute('tabindex', '-1');
      });
      panelsContainer.querySelectorAll('.author-tabs-panel').forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('hidden', '');
      });

      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');
      button.setAttribute('tabindex', '0');

      const targetPanel = panelsContainer.querySelector(`#author-tabpanel-${i}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.removeAttribute('hidden');
      }
    });

    // Keyboard navigation
    button.addEventListener('keydown', (e) => {
      const buttons = [...tabNav.querySelectorAll('.author-tabs-button')];
      const idx = buttons.indexOf(button);
      let target = -1;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        target = (idx + 1) % buttons.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        target = (idx - 1 + buttons.length) % buttons.length;
      } else if (e.key === 'Home') {
        e.preventDefault();
        target = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        target = buttons.length - 1;
      }

      if (target >= 0) {
        buttons[target].click();
        buttons[target].focus();
      }
    });
  });

  block.append(panelsContainer, tabNav);
}
