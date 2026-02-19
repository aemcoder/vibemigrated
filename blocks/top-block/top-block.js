export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const header = row.children[0];
    const content = row.children[1];

    // Add structural classes
    row.classList.add('top-block-item', 'top-block-item--expanded');
    header.classList.add('top-block-header');
    content.classList.add('top-block-content');

    // Add chevron icon to header
    const chevron = document.createElement('span');
    chevron.classList.add('top-block-chevron');
    chevron.setAttribute('aria-hidden', 'true');
    header.appendChild(chevron);

    // Toggle accordion on header click
    header.addEventListener('click', () => {
      const isExpanded = row.classList.contains('top-block-item--expanded');
      row.classList.toggle('top-block-item--expanded');
      header.setAttribute('aria-expanded', String(!isExpanded));
      content.setAttribute('aria-hidden', String(isExpanded));
    });

    // Set initial ARIA states
    header.setAttribute('role', 'button');
    header.setAttribute('aria-expanded', 'true');
    header.setAttribute('tabindex', '0');
    content.setAttribute('role', 'region');
    content.setAttribute('aria-hidden', 'false');

    // Allow keyboard activation
    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        header.click();
      }
    });
  });
}
