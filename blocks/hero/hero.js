export default function decorate(block) {
  // Get the first (and only) row
  const row = block.children[0];
  if (!row) return;

  const cell = row.children[0];
  if (!cell) return;

  // Find the picture element (background image)
  const picture = cell.querySelector('picture');

  // Find text content elements
  const heading = cell.querySelector('h1, h2');
  const paragraphs = [...cell.querySelectorAll('p')];

  // Separate image paragraph from text paragraphs
  const imageParagraph = paragraphs.find((p) => p.querySelector('picture'));
  const textParagraphs = paragraphs.filter((p) => !p.querySelector('picture'));

  // Create background image container
  const bgContainer = document.createElement('div');
  bgContainer.classList.add('hero-background');
  if (picture) {
    bgContainer.append(picture);
  }

  // Create content overlay
  const contentOverlay = document.createElement('div');
  contentOverlay.classList.add('hero-content');

  if (heading) {
    contentOverlay.append(heading);
  }

  textParagraphs.forEach((p) => {
    // Check if this paragraph contains a link (CTA)
    const link = p.querySelector('a');
    if (link) {
      p.classList.add('hero-cta');
      link.classList.add('hero-button');
    } else {
      p.classList.add('hero-subtitle');
    }
    contentOverlay.append(p);
  });

  // Clear the block and rebuild with new structure
  block.textContent = '';
  block.append(bgContainer);
  block.append(contentOverlay);
}
