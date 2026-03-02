export default function decorate(block) {
  // The block has a single row with a single cell containing all content.
  // Structure: copyright paragraph, links paragraph, trademark paragraph, logo paragraph.
  const cell = block.querySelector(':scope > div > div');
  if (!cell) return;

  // Tag sections for styling
  const paragraphs = cell.querySelectorAll(':scope > p');
  paragraphs.forEach((p, index) => {
    if (index === 0) {
      p.classList.add('footer-content-copyright');
    } else if (index === 1) {
      p.classList.add('footer-content-links');
    } else if (index === 2) {
      p.classList.add('footer-content-trademark');
    } else if (index === 3) {
      p.classList.add('footer-content-logo');
    }
  });
}
