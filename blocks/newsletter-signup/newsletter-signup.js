export default function decorate(block) {
  // Find the image and content elements
  const rows = [...block.children];

  if (rows.length >= 1) {
    const firstRow = rows[0];
    const columns = [...firstRow.children];

    // If there's a single column with all content
    if (columns.length === 1) {
      const col = columns[0];
      // Wrap text content for styling
      const textElements = [...col.querySelectorAll('h1, h2, h3, p, .button-wrapper')];
      if (textElements.length > 0) {
        const textWrapper = document.createElement('div');
        textWrapper.classList.add('newsletter-signup-text');
        textElements.forEach((el) => textWrapper.appendChild(el));
        col.prepend(textWrapper);
      }
    }

    // If there are two columns (image + text)
    if (columns.length === 2) {
      columns[0].classList.add('newsletter-signup-image');
      columns[1].classList.add('newsletter-signup-text');
    }
  }
}
