/**
 * Rich Header Block
 * Hero-style header with background image and overlaid text
 * Migrated from AstraZeneca .richHeader component
 */
export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  if (rows.length === 0) return;

  // First row contains the image
  const firstRow = rows[0];
  const firstCell = firstRow?.querySelector(':scope > div');

  // Find the picture element
  const picture = firstCell?.querySelector('picture');

  // Find heading (h1, h2, h3, etc.)
  const heading = firstCell?.querySelector('h1, h2, h3, h4, h5, h6');

  // Create wrapper structure
  const wrapper = document.createElement('div');
  wrapper.className = 'rich-header-wrapper';

  // Create asset wrapper for background image
  const assetWrapper = document.createElement('div');
  assetWrapper.className = 'rich-header-asset';

  if (picture) {
    assetWrapper.appendChild(picture.cloneNode(true));
  }

  // Create content wrapper for text overlay
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'rich-header-content';

  if (heading) {
    const headingClone = heading.cloneNode(true);
    headingClone.className = 'rich-header-title';
    contentWrapper.appendChild(headingClone);
  }

  // Assemble the structure
  wrapper.appendChild(assetWrapper);
  wrapper.appendChild(contentWrapper);

  // Clear block and add new structure
  block.textContent = '';
  block.appendChild(wrapper);
}
