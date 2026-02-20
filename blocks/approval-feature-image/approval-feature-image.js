export default function decorate(block) {
  // Get the single content row
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('approval-feature-image-content');
  }

  // Wrap text content for positioning
  const cell = row?.querySelector(':scope > div');
  if (cell) {
    cell.classList.add('approval-feature-image-text');
  }

  // Style the attribution paragraph
  const attribution = block.querySelector('p');
  if (attribution) {
    attribution.classList.add('approval-feature-image-attribution');
  }
}
