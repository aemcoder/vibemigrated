export default function decorate(block) {
  // Get the first row's first column
  const row = block.children[0];
  if (!row) return;

  const col = row.children[0];
  if (!col) return;

  // Find the link and add a chevron arrow after text
  const link = col.querySelector('a');
  if (link) {
    link.classList.add('announcement-banner-cta');
    // Add chevron arrow span
    const chevron = document.createElement('span');
    chevron.classList.add('announcement-banner-chevron');
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = '\u203A'; // single right-pointing angle quotation mark
    link.appendChild(chevron);
  }
}
