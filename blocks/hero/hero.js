export default function decorate(block) {
  // Get the first (and only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const col = row.querySelector(':scope > div');
  if (!col) return;

  // Extract the image (first picture element)
  const picture = col.querySelector('picture');

  // Extract text content elements
  const heading = col.querySelector('h1, h2, h3');
  const paragraphs = col.querySelectorAll('p');

  // Separate content paragraphs from the image paragraph
  const textContent = [];
  const ctaLinks = [];

  paragraphs.forEach((p) => {
    // Skip image-containing paragraphs
    if (p.querySelector('picture')) return;

    // Check if paragraph contains a link (CTA button)
    const link = p.querySelector('a');
    if (link) {
      ctaLinks.push(link);
    } else if (p.textContent.trim()) {
      textContent.push(p);
    }
  });

  // Build hero structure
  block.textContent = '';

  // Background image container
  if (picture) {
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('hero-bg');
    bgContainer.append(picture);
    block.append(bgContainer);
  }

  // Overlay with dark gradient
  const overlay = document.createElement('div');
  overlay.classList.add('hero-overlay');
  block.append(overlay);

  // Content container
  const content = document.createElement('div');
  content.classList.add('hero-content');

  if (heading) {
    content.append(heading);
  }

  textContent.forEach((p) => {
    p.classList.add('hero-strapline');
    content.append(p);
  });

  if (ctaLinks.length > 0) {
    const ctaWrapper = document.createElement('div');
    ctaWrapper.classList.add('hero-cta');
    ctaLinks.forEach((link) => {
      link.className = 'hero-button';
      ctaWrapper.append(link);
    });
    content.append(ctaWrapper);
  }

  block.append(content);
}
