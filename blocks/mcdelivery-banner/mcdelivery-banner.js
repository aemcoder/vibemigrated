export default function decorate(block) {
  // Get the single row with two columns (image + content)
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('mcdelivery-banner-row');
    const columns = row.querySelectorAll(':scope > div');
    if (columns.length >= 2) {
      columns[0].classList.add('mcdelivery-banner-image');
      columns[1].classList.add('mcdelivery-banner-content');

      // Mark the legal/disclaimer text (paragraph starting with *)
      const paragraphs = columns[1].querySelectorAll('p');
      paragraphs.forEach((p) => {
        const text = p.textContent.trim();
        if (text.startsWith('*') && text.length > 50) {
          p.classList.add('mcdelivery-banner-legal');
        }
      });
    }
  }
}
