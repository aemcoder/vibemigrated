export default function decorate(block) {
  // Get the first (and only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const col = row.querySelector(':scope > div');
  if (!col) return;

  // Extract the picture element to use as background
  const picture = col.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      img.classList.add('hero-bg-image');
    }
    picture.classList.add('hero-bg');
  }

  // Wrap remaining content in an overlay container
  const content = document.createElement('div');
  content.classList.add('hero-content');

  // Move all remaining children from col into content wrapper
  // (picture will be moved separately)
  const children = [...col.childNodes];
  children.forEach((child) => {
    if (child !== picture) {
      content.appendChild(child);
    }
  });

  // Add arrow icon to the CTA button
  const ctaLink = content.querySelector('a.button');
  if (ctaLink) {
    const arrow = document.createElement('span');
    arrow.classList.add('hero-cta-arrow');
    arrow.textContent = '\u203A';
    ctaLink.appendChild(arrow);
  }

  // Replace the row content with our new structure
  block.textContent = '';
  if (picture) block.appendChild(picture);
  block.appendChild(content);
}
