export default function decorate(block) {
  // Get the single row/cell content
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');
  if (!cell) return;

  // Extract elements
  const picture = cell.querySelector('picture');
  const h1 = cell.querySelector('h1');
  const paragraphs = cell.querySelectorAll('p');

  // Separate content paragraphs from image paragraph
  const contentParagraphs = [];
  paragraphs.forEach((p) => {
    if (!p.querySelector('picture')) {
      contentParagraphs.push(p);
    }
  });

  // Build hero structure
  block.innerHTML = '';

  // Background image container
  if (picture) {
    const bgWrapper = document.createElement('div');
    bgWrapper.classList.add('hero-background');
    bgWrapper.append(picture);
    block.append(bgWrapper);
  }

  // Content overlay
  const content = document.createElement('div');
  content.classList.add('hero-content');

  if (h1) {
    content.append(h1);
  }

  contentParagraphs.forEach((p, index) => {
    const link = p.querySelector('a');
    if (link) {
      // CTA button
      const ctaWrapper = document.createElement('div');
      ctaWrapper.classList.add('hero-cta');
      // Add arrow indicator
      const arrow = document.createElement('span');
      arrow.classList.add('hero-cta-arrow');
      arrow.textContent = '\u203A';
      link.append(arrow);
      link.classList.add('hero-button');
      ctaWrapper.append(link);
      content.append(ctaWrapper);
    } else if (index === 0) {
      // Strapline / subtitle
      p.classList.add('hero-strapline');
      content.append(p);
    } else {
      content.append(p);
    }
  });

  block.append(content);
}
