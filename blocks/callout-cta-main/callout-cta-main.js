export default function decorate(block) {
  // The block contains heading text and a CTA button
  // Wrap content for centering and layout
  const wrapper = document.createElement('div');
  wrapper.className = 'callout-cta-main-content';

  // Move all children into the wrapper
  while (block.firstElementChild) {
    const row = block.firstElementChild;
    // Unwrap the row/col divs and move inner content
    const col = row.querySelector('div');
    if (col) {
      while (col.firstChild) {
        wrapper.appendChild(col.firstChild);
      }
    }
    row.remove();
  }

  block.appendChild(wrapper);
}
