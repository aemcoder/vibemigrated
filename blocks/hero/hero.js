export default function decorate(block) {
  // Get the first (and only) row's first column
  const row = block.querySelector(':scope > div');
  if (!row) return;
  const col = row.querySelector(':scope > div') || row;

  // Extract content elements
  const picture = col.querySelector('picture');
  const h1 = col.querySelector('h1');
  const paragraphs = [...col.querySelectorAll('p')];

  // Build hero structure
  block.textContent = '';

  // Background image container
  if (picture) {
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('hero-background');
    bgContainer.append(picture);
    block.append(bgContainer);
  }

  // Content overlay
  const content = document.createElement('div');
  content.classList.add('hero-content');

  if (h1) {
    content.append(h1);
  }

  // Add remaining paragraphs (strapline + CTA)
  paragraphs.forEach((p) => {
    // Skip the picture paragraph
    if (p.querySelector('picture')) return;

    const link = p.querySelector('a');
    if (link) {
      // CTA wrapper
      const ctaWrapper = document.createElement('div');
      ctaWrapper.classList.add('hero-cta');
      link.classList.add('hero-button');
      ctaWrapper.append(link);
      content.append(ctaWrapper);
    } else {
      // Strapline text
      const strapline = document.createElement('div');
      strapline.classList.add('hero-strapline');
      strapline.textContent = p.textContent;
      content.append(strapline);
    }
  });

  block.append(content);
}
