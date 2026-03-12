/**
 * Footnotes Block
 * Displays legal footnotes and disclaimer text with numbered superscript references.
 * @param {Element} block - The footnotes block element
 */
export default function decorate(block) {
  // Get the single content cell
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');
    cells.forEach((cell) => {
      // Find the heading
      const heading = cell.querySelector('h3');
      if (heading) {
        heading.classList.add('footnotes-heading');
      }

      // Process paragraphs
      const paragraphs = cell.querySelectorAll('p');
      paragraphs.forEach((p) => {
        const sup = p.querySelector('sup');
        const small = p.querySelector('small');

        if (sup) {
          // This is a numbered footnote
          p.classList.add('footnotes-item');
          sup.classList.add('footnotes-number');
        } else if (small) {
          // This is legal disclaimer text
          p.classList.add('footnotes-legal');
        }
      });
    });
  });
}
