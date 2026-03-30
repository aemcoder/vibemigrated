export default async function decorate(block) {
  // Block has one row with two cells: [text, image]
  // Structure is already correct for CSS flex layout
  const rows = [...block.children];
  rows.forEach((row) => {
    const cells = [...row.children];
    // Add semantic classes for styling hooks
    if (cells.length >= 2) {
      cells[0].classList.add('intro-columns-text');
      cells[1].classList.add('intro-columns-media');
    }
  });
}
