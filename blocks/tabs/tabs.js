// eslint-disable-next-line import/no-unresolved
import { toClassName } from '../../scripts/aem.js';

function hasTabContent(tabLabel) {
  const img = tabLabel.querySelector('img, picture');
  const texts = [...tabLabel.querySelectorAll('p')].filter(
    (p) => !p.querySelector('img, picture'),
  );
  return img && texts.length >= 1;
}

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
  tablist.setAttribute('aria-label', 'Testimonials');

  const rows = [...block.children];
  rows.forEach((row, i) => {
    const tabLabel = row.children[0];
    const id = hasTabContent(tabLabel)
      ? toClassName(
        [...tabLabel.querySelectorAll('p')]
          .filter((p) => !p.querySelector('img, picture'))[0]
          ?.textContent?.trim() || `tab-${i}`,
      )
      : toClassName(tabLabel.textContent);

    // decorate tabpanel
    row.className = 'tabs-panel';
    row.id = `tabpanel-${id}`;
    row.setAttribute('aria-hidden', !!i);
    row.setAttribute('aria-labelledby', `tab-${id}`);
    row.setAttribute('role', 'tabpanel');

    // build tab button
    if (hasTabContent(tabLabel)) {
      const { button } = buildTabButton(tabLabel, i);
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
      tablist.append(button);
    } else {
      const button = document.createElement('button');
      button.className = 'tabs-tab';
      button.id = `tab-${id}`;
      button.innerHTML = tabLabel.innerHTML;
      button.setAttribute('aria-controls', `tabpanel-${id}`);
      button.setAttribute('aria-selected', !i);
      button.setAttribute('role', 'tab');
      button.setAttribute('type', 'button');
      button.addEventListener('click', () => {
        block.querySelectorAll('[role=tabpanel]').forEach((panel) => {
          panel.setAttribute('aria-hidden', true);
        });
        tablist.querySelectorAll('button').forEach((btn) => {
          btn.setAttribute('aria-selected', false);
        });
        row.setAttribute('aria-hidden', false);
        button.setAttribute('aria-selected', true);
      });
      tablist.append(button);
    }
    tabLabel.remove();
  });

  block.prepend(tablist);
}
