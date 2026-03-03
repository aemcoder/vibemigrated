// eslint-disable-next-line import/no-unresolved
import { toClassName } from '../../scripts/aem.js';

function buildTabButton(tabLabel, index) {
  const img = tabLabel.querySelector('img');
  const texts = [...tabLabel.querySelectorAll('p')].filter(
    (p) => !p.querySelector('img, picture'),
  );

  const nameText = texts[0]?.textContent?.trim() || `Tab ${index + 1}`;
  const subtitleText = texts[1]?.textContent?.trim() || '';
  const id = toClassName(nameText);
  const imgSrc = img?.getAttribute('src') || '';
  const imgAlt = img?.getAttribute('alt') || nameText;

  const button = document.createElement('button');
  button.className = 'tabs-tab';
  button.id = `tab-${id}`;
  button.setAttribute('aria-controls', `tabpanel-${id}`);
  button.setAttribute('aria-selected', index === 0);
  button.setAttribute('role', 'tab');
  button.setAttribute('type', 'button');
  button.setAttribute('tabindex', index === 0 ? '0' : '-1');

  button.innerHTML = `
    <div class="tab-avatar">
      <img src="${imgSrc}" alt="${imgAlt}" loading="lazy">
    </div>
    <div class="tab-info">
      <div class="tab-name">${nameText}</div>
      ${subtitleText ? `<div class="tab-subtitle">${subtitleText}</div>` : ''}
    </div>
  `;

  return { button, id };
}

export default async function decorate(block) {
  const tablist = document.createElement('div');
  tablist.className = 'tabs-list';
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', 'Authors');

  const rows = [...block.children];
  rows.forEach((row, i) => {
    const tabLabel = row.children[0];
    const tabContent = row.children[1];
    const { button, id } = buildTabButton(tabLabel, i);

    // decorate tabpanel
    row.className = 'tabs-panel';
    row.id = `tabpanel-${id}`;
    row.setAttribute('aria-hidden', !!i);
    row.setAttribute('aria-labelledby', `tab-${id}`);
    row.setAttribute('role', 'tabpanel');

    // Structure the panel content: image left, text right
    if (tabContent) {
      const panelImg = tabContent.querySelector('img');
      const panelTexts = [...tabContent.querySelectorAll('p')].filter(
        (p) => !p.querySelector('img, picture'),
      );

      const contentWrapper = document.createElement('div');
      contentWrapper.className = 'panel-content';

      // Image column
      const imageCol = document.createElement('div');
      imageCol.className = 'panel-image';
      if (panelImg) {
        const imgClone = panelImg.closest('picture') || panelImg;
        imageCol.appendChild(imgClone.cloneNode(true));
      }

      // Text column
      const textCol = document.createElement('div');
      textCol.className = 'panel-text';

      if (panelTexts.length > 0) {
        // First text = name (bold)
        const nameEl = document.createElement('div');
        nameEl.className = 'panel-author-name';
        nameEl.innerHTML = panelTexts[0]?.innerHTML || '';
        textCol.appendChild(nameEl);
      }

      if (panelTexts.length > 1) {
        // Second text = role
        const roleEl = document.createElement('div');
        roleEl.className = 'panel-author-role';
        roleEl.textContent = panelTexts[1]?.textContent?.trim() || '';
        textCol.appendChild(roleEl);
      }

      if (panelTexts.length > 2) {
        // Third text = quote
        const quoteEl = document.createElement('p');
        quoteEl.className = 'panel-quote';
        quoteEl.textContent = panelTexts[2]?.textContent?.trim() || '';
        textCol.appendChild(quoteEl);
      }

      contentWrapper.appendChild(imageCol);
      contentWrapper.appendChild(textCol);

      // Clear row content and append structured content
      row.innerHTML = '';
      row.appendChild(contentWrapper);
    }

    // click handler
    button.addEventListener('click', () => {
      block.querySelectorAll('[role=tabpanel]').forEach((panel) => {
        panel.setAttribute('aria-hidden', true);
      });
      tablist.querySelectorAll('button').forEach((btn) => {
        btn.setAttribute('aria-selected', false);
        btn.setAttribute('tabindex', '-1');
      });
      row.setAttribute('aria-hidden', false);
      button.setAttribute('aria-selected', true);
      button.setAttribute('tabindex', '0');
    });

    // keyboard navigation
    button.addEventListener('keydown', (e) => {
      const buttons = [...tablist.querySelectorAll('button')];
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

    tablist.append(button);
    tabLabel.remove();
  });

  // Append tablist AFTER panels (tab menu at bottom, matching source layout)
  block.append(tablist);
}
