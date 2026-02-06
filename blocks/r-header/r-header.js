export default function decorate(block) {
  // Get the content from the block
  const rows = [...block.children];

  if (rows.length === 0) return;

  // First row contains the image and heading
  const firstRow = rows[0];
  const cols = [...firstRow.children];

  // Find the picture/image element
  const picture = block.querySelector('picture');
  const heading = block.querySelector('h1, h2, h3');

  // Create the wrapper structure
  const wrapper = document.createElement('div');
  wrapper.className = 'r-header-wrapper';

  // Create asset wrapper for background image
  if (picture) {
    const assetWrapper = document.createElement('div');
    assetWrapper.className = 'r-header-asset';
    assetWrapper.append(picture);
    wrapper.append(assetWrapper);
  }

  // Create content wrapper for heading
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'r-header-content';

  if (heading) {
    const headingWrapper = document.createElement('div');
    headingWrapper.className = 'r-header-title';
    headingWrapper.append(heading);
    contentWrapper.append(headingWrapper);
  }

  wrapper.append(contentWrapper);

  // Clear and rebuild block
  block.textContent = '';
  block.append(wrapper);
}
