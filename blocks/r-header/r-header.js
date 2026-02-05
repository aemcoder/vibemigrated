/**
 * R-Header Block - Rich Header Hero
 * Decorates a hero banner with full-width background image and overlaid title
 * Source: AstraZeneca .richHeader component
 */
export default function decorate(block) {
  // Get the content from the block rows
  const rows = [...block.children];

  // Clear the block for restructuring
  block.textContent = '';

  // Find the picture and heading elements
  let picture = null;
  let heading = null;

  rows.forEach((row) => {
    const pics = row.querySelectorAll('picture');
    const headings = row.querySelectorAll('h1, h2, h3, h4, h5, h6');

    if (pics.length > 0 && !picture) {
      picture = pics[0].cloneNode(true);
    }

    if (headings.length > 0 && !heading) {
      heading = headings[0].cloneNode(true);
      // Ensure it's an h1 for semantic purposes
      if (heading.tagName !== 'H1') {
        const h1 = document.createElement('h1');
        h1.innerHTML = heading.innerHTML;
        heading = h1;
      }
    }
  });

  // Add background image
  if (picture) {
    block.appendChild(picture);
  }

  // Create content wrapper
  const content = document.createElement('div');
  content.className = 'r-header-content';

  // Add heading
  if (heading) {
    content.appendChild(heading);
  }

  block.appendChild(content);
}
