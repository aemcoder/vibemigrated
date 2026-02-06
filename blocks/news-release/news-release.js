export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];
  if (rows.length === 0) return;

  // First row is the header (icon + title)
  const headerRow = rows[0];
  const headerCells = [...headerRow.children];

  // Create accordion structure
  const accordion = document.createElement('div');
  accordion.className = 'news-release-accordion';

  // Create header
  const header = document.createElement('button');
  header.className = 'news-release-header';
  header.setAttribute('aria-expanded', 'true');

  // Add icon if present
  if (headerCells[0]) {
    const iconWrapper = document.createElement('span');
    iconWrapper.className = 'news-release-icon';
    const img = headerCells[0].querySelector('img');
    if (img) {
      iconWrapper.appendChild(img.cloneNode(true));
    }
    header.appendChild(iconWrapper);
  }

  // Add title
  if (headerCells[1]) {
    const title = document.createElement('span');
    title.className = 'news-release-title';
    title.textContent = headerCells[1].textContent.trim();
    header.appendChild(title);
  }

  // Add chevron icon
  const chevron = document.createElement('span');
  chevron.className = 'news-release-chevron';
  chevron.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
  header.appendChild(chevron);

  accordion.appendChild(header);

  // Create content panel
  const panel = document.createElement('div');
  panel.className = 'news-release-panel';

  // Process remaining rows as content
  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i];
    const cells = [...row.children];

    cells.forEach((cell) => {
      const content = document.createElement('div');
      content.className = 'news-release-content-item';

      // Check if it's a date (short text, often starts with month)
      const text = cell.textContent.trim();
      const isDate = /^(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d/.test(text);

      if (isDate) {
        content.className = 'news-release-date';
        content.textContent = text;
      } else if (cell.querySelector('a')) {
        // It's a link
        content.className = 'news-release-cta';
        const link = cell.querySelector('a');
        const ctaLink = document.createElement('a');
        ctaLink.href = link.href;
        ctaLink.textContent = link.textContent.trim();
        ctaLink.className = 'news-release-link';
        content.appendChild(ctaLink);
      } else {
        // It's the headline
        content.className = 'news-release-headline';
        content.innerHTML = cell.innerHTML;
      }

      panel.appendChild(content);
    });
  }

  accordion.appendChild(panel);

  // Add toggle functionality
  header.addEventListener('click', () => {
    const expanded = header.getAttribute('aria-expanded') === 'true';
    header.setAttribute('aria-expanded', !expanded);
    panel.classList.toggle('collapsed', expanded);
    accordion.classList.toggle('collapsed', expanded);
  });

  // Clear block and add accordion
  block.textContent = '';
  block.appendChild(accordion);
}
