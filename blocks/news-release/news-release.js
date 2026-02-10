export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // Create accordion structure
  const accordionItems = [];

  rows.forEach((row, index) => {
    const cols = [...row.children];
    if (cols.length >= 2) {
      // First column: header content (icon + title)
      // Second column: panel content (date, headline, link)
      const headerContent = cols[0];
      const panelContent = cols[1];

      // Create accordion item
      const item = document.createElement('div');
      item.className = 'news-release-item';

      // Create header button
      const header = document.createElement('button');
      header.className = 'news-release-header';
      header.setAttribute('aria-expanded', index === 0 ? 'true' : 'false');
      header.setAttribute('aria-controls', `news-release-panel-${index}`);

      // Move header content
      const icon = headerContent.querySelector('img, picture');
      if (icon) {
        const iconWrapper = document.createElement('span');
        iconWrapper.className = 'news-release-icon';
        iconWrapper.appendChild(icon.cloneNode(true));
        header.appendChild(iconWrapper);
      }

      // Get title text
      const titleText = headerContent.textContent.trim();
      const title = document.createElement('span');
      title.className = 'news-release-title';
      title.textContent = titleText;
      header.appendChild(title);

      // Add toggle indicator
      const toggle = document.createElement('span');
      toggle.className = 'news-release-toggle';
      toggle.setAttribute('aria-hidden', 'true');
      header.appendChild(toggle);

      item.appendChild(header);

      // Create panel
      const panel = document.createElement('div');
      panel.className = 'news-release-panel';
      panel.id = `news-release-panel-${index}`;
      panel.setAttribute('role', 'region');

      // Set initial state
      if (index === 0) {
        panel.classList.add('news-release-panel--expanded');
        item.classList.add('news-release-item--expanded');
      }

      // Process panel content
      const panelInner = document.createElement('div');
      panelInner.className = 'news-release-panel-content';

      // Move all content from panel column
      while (panelContent.firstChild) {
        panelInner.appendChild(panelContent.firstChild);
      }

      panel.appendChild(panelInner);
      item.appendChild(panel);

      accordionItems.push(item);

      // Add click handler
      header.addEventListener('click', () => {
        const isExpanded = header.getAttribute('aria-expanded') === 'true';

        // Close all items
        accordionItems.forEach((accItem) => {
          const accHeader = accItem.querySelector('.news-release-header');
          const accPanel = accItem.querySelector('.news-release-panel');
          accHeader.setAttribute('aria-expanded', 'false');
          accPanel.classList.remove('news-release-panel--expanded');
          accItem.classList.remove('news-release-item--expanded');
        });

        // Toggle current item
        if (!isExpanded) {
          header.setAttribute('aria-expanded', 'true');
          panel.classList.add('news-release-panel--expanded');
          item.classList.add('news-release-item--expanded');
        }
      });
    }
  });

  // Clear block and add accordion items
  block.textContent = '';
  accordionItems.forEach((item) => block.appendChild(item));
}
