export default function decorate(block) {
  // Extract the picture element and use it as background
  const picture = block.querySelector('picture');

  if (picture) {
    // Create background image container
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('hero-bg');
    bgContainer.append(picture);
    block.prepend(bgContainer);
  }

  // Wrap remaining content in overlay container
  const contentRow = block.querySelector(':scope > div');
  if (contentRow) {
    const contentCol = contentRow.querySelector(':scope > div');
    if (contentCol) {
      contentCol.classList.add('hero-content');
    }
    contentRow.classList.add('hero-inner');
  }

  // Style CTA links as inverse buttons
  block.querySelectorAll('a').forEach((a) => {
    a.classList.add('hero-cta');
    // Add arrow indicator
    if (!a.querySelector('.hero-cta-arrow')) {
      const arrow = document.createElement('span');
      arrow.classList.add('hero-cta-arrow');
      arrow.textContent = '\u203A';
      a.append(arrow);
    }
  });
}
