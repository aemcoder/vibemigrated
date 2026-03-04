export default function decorate(block) {
  // Get the first (and only) row
  const row = block.children[0];
  if (!row) return;

  const col = row.children[0];
  if (!col) return;

  // Find the picture element and move it to be a background container
  const picture = col.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      // Create background image container
      const bgContainer = document.createElement('div');
      bgContainer.classList.add('hero-bg');
      bgContainer.append(picture);
      block.prepend(bgContainer);
    }
  }

  // Wrap remaining content in overlay container
  const content = document.createElement('div');
  content.classList.add('hero-content');

  // Move all remaining children from the row into the content wrapper
  while (col.firstChild) {
    content.append(col.firstChild);
  }

  // Find CTA links and ensure button styling
  const links = content.querySelectorAll('a');
  links.forEach((link) => {
    const parent = link.closest('p');
    if (parent) {
      parent.classList.add('hero-cta');
    }
  });

  // Replace original row with content overlay
  row.replaceWith(content);
}
