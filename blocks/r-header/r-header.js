/**
 * R-Header Block (Rich Header)
 * A hero banner with a full-width background image and overlay text
 * Migrated from AstraZeneca .richHeader component
 */
export default function decorate(block) {
  // Get content from the block
  const rows = [...block.children];

  if (rows.length === 0) return;

  // Extract image and text content
  const firstRow = rows[0];
  const columns = [...firstRow.children];

  // Find image element
  const picture = block.querySelector('picture');
  const img = picture?.querySelector('img');

  // Find heading text
  const heading = block.querySelector('h1, h2, h3');

  // Clear the block
  block.innerHTML = '';

  // Create wrapper structure
  const wrapper = document.createElement('div');
  wrapper.className = 'r-header-wrapper';

  // Create image container
  if (picture) {
    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'r-header-image';
    imageWrapper.appendChild(picture);
    wrapper.appendChild(imageWrapper);
  }

  // Create content container
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'r-header-content';

  if (heading) {
    const headingWrapper = document.createElement('div');
    headingWrapper.className = 'r-header-title';
    headingWrapper.appendChild(heading);
    contentWrapper.appendChild(headingWrapper);
  }

  wrapper.appendChild(contentWrapper);
  block.appendChild(wrapper);
}
