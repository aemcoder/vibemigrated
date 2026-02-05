export default function decorate(block) {
  // Get the content rows
  const rows = [...block.children];
  if (rows.length === 0) return;

  // Find the picture (usually in first row) and heading (usually in second row)
  const picture = block.querySelector('picture');
  const heading = block.querySelector('h1, h2, h3');

  // Create wrapper structure
  const wrapper = document.createElement('div');
  wrapper.className = 'r-header-wrapper';

  // Background image container
  if (picture) {
    const assetWrapper = document.createElement('div');
    assetWrapper.className = 'r-header-asset-wrapper';
    assetWrapper.append(picture);
    wrapper.append(assetWrapper);
  }

  // Content overlay with constrained width
  const constrained = document.createElement('div');
  constrained.className = 'r-header-constrained';

  const content = document.createElement('div');
  content.className = 'r-header-content';

  if (heading) {
    const title = document.createElement('h1');
    title.className = 'r-header-title';
    title.innerHTML = `<span>${heading.textContent}</span>`;
    content.append(title);
  }

  constrained.append(content);
  wrapper.append(constrained);

  // Clear and rebuild block
  block.textContent = '';
  block.append(wrapper);
}
