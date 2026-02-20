export default function decorate(block) {
  // Find the first image and promote it to background
  const picture = block.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      // Create background container
      const bgContainer = document.createElement('div');
      bgContainer.classList.add('workflow-feature-image-bg');
      bgContainer.append(picture);
      block.prepend(bgContainer);
    }
  }

  // Wrap remaining content (heading + button) in a content container
  const rows = block.querySelectorAll(':scope > div');
  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      // Check if this column has text content (heading, buttons)
      const heading = col.querySelector('h1, h2, h3, h4, h5, h6');
      const buttons = col.querySelectorAll('.button-container');
      if (heading || buttons.length > 0) {
        col.classList.add('workflow-feature-image-content');
      }
    });
  });

  // Add arrow icon to buttons
  const buttons = block.querySelectorAll('a.button');
  buttons.forEach((btn) => {
    btn.classList.add('workflow-feature-image-btn');
    const arrow = document.createElement('span');
    arrow.classList.add('workflow-feature-image-arrow');
    arrow.textContent = '\u2192';
    btn.append(arrow);
  });
}
