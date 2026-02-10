/**
 * Hero Block - Migrated from AstraZeneca
 * Decorates the hero block with proper structure for content and image layout
 */
export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  if (rows.length === 0) return;

  // Create the main content wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'hero-wrapper-inner';

  // First row typically contains the content
  const contentRow = rows[0];
  const cols = [...contentRow.children];

  // Create content column
  const contentCol = document.createElement('div');
  contentCol.className = 'hero-content';

  // Create image column
  const imageCol = document.createElement('div');
  imageCol.className = 'hero-image';

  // Process columns
  cols.forEach((col, index) => {
    const picture = col.querySelector('picture');
    const heading = col.querySelector('h1, h2, h3');
    const paragraphs = col.querySelectorAll('p');
    const links = col.querySelectorAll('a');

    // If column has a picture and no heading, it's likely the image column
    if (picture && !heading) {
      imageCol.appendChild(picture.cloneNode(true));
    } else {
      // Move all content to content column
      if (heading) {
        contentCol.appendChild(heading.cloneNode(true));
      }

      // Process paragraphs - look for tagline and buttons
      paragraphs.forEach((p) => {
        const link = p.querySelector('a');
        if (link) {
          // This is a button/CTA
          const buttonContainer = document.createElement('p');
          buttonContainer.className = 'button-container';
          const btn = link.cloneNode(true);
          btn.className = 'button';
          buttonContainer.appendChild(btn);
          contentCol.appendChild(buttonContainer);
        } else if (p.textContent.trim()) {
          // This is a tagline/strapline
          const tagline = document.createElement('p');
          tagline.className = 'hero-tagline';
          tagline.textContent = p.textContent.trim();
          contentCol.appendChild(tagline);
        }
      });

      // Handle standalone links not in paragraphs
      if (links.length > 0 && !col.querySelector('p a')) {
        links.forEach((link) => {
          const buttonContainer = document.createElement('p');
          buttonContainer.className = 'button-container';
          const btn = link.cloneNode(true);
          btn.className = 'button';
          buttonContainer.appendChild(btn);
          contentCol.appendChild(buttonContainer);
        });
      }
    }
  });

  // If there are additional rows, check for background image
  if (rows.length > 1) {
    const bgRow = rows[1];
    const bgPicture = bgRow.querySelector('picture');
    if (bgPicture) {
      bgPicture.className = 'hero-bg';
      block.insertBefore(bgPicture, block.firstChild);
    }
  }

  // Assemble the wrapper
  wrapper.appendChild(contentCol);
  if (imageCol.children.length > 0) {
    wrapper.appendChild(imageCol);
  }

  // Clear and rebuild block
  block.textContent = '';
  block.appendChild(wrapper);
}
