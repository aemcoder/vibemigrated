export default function decorate(block) {
  // Get the single row/cell content
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');
  if (!cell) return;

  // Extract elements
  const picture = cell.querySelector('picture');
  const h1 = cell.querySelector('h1');
  const paragraphs = cell.querySelectorAll('p');

  // Build hero structure
  block.innerHTML = '';

  // Image container (background)
  if (picture) {
    const imageContainer = document.createElement('div');
    imageContainer.classList.add('hero-image');
    imageContainer.append(picture);
    block.append(imageContainer);
  }

  // Content overlay
  const content = document.createElement('div');
  content.classList.add('hero-content');

  if (h1) {
    content.append(h1);
  }

  // Add remaining paragraphs (subtitle, CTA)
  paragraphs.forEach((p) => {
    // Skip the picture paragraph
    if (p.querySelector('picture')) return;

    const link = p.querySelector('a');
    if (link) {
      // CTA button
      const ctaWrapper = document.createElement('div');
      ctaWrapper.classList.add('hero-cta');
      link.className = 'hero-button';
      ctaWrapper.append(link);
      content.append(ctaWrapper);
    } else {
      // Subtitle/strapline
      const subtitle = document.createElement('p');
      subtitle.classList.add('hero-subtitle');
      subtitle.textContent = p.textContent;
      content.append(subtitle);
    }
  });

  block.append(content);
}
