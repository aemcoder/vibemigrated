export default async function decorate(block) {
  // The block has one row with two cells: [image, text]
  // Use display: contents on the row so CSS can position cells freely
  const row = block.children[0];
  if (!row) return;

  const cells = [...row.children];
  const imageCell = cells[0];
  const textCell = cells[1];

  // Ensure image fills the hero as background
  if (imageCell) {
    const img = imageCell.querySelector('img');
    if (img) {
      img.setAttribute('loading', 'eager');
    }
  }
}
