export default function decorate(block) {
  // Get the first (only) row's first column
  const cell = block.querySelector(':scope > div > div');
  if (!cell) return;

  const children = [...cell.children];

  children.forEach((child) => {
    // First paragraph is the eyebrow
    if (child.tagName === 'P' && !child.querySelector('a') && !child.classList.contains('button-wrapper')) {
      const text = child.textContent.trim();
      if (text === text.toUpperCase() && text.length < 50) {
        child.classList.add('pricing-header-eyebrow');
      }
    }

    // Paragraph with a link becomes the CTA
    if (child.tagName === 'P' && child.querySelector('a')) {
      child.classList.add('pricing-header-cta');
      const link = child.querySelector('a');
      if (link) {
        link.classList.add('pricing-header-button');
        // Add arrow
        const arrow = document.createElement('span');
        arrow.classList.add('pricing-header-arrow');
        arrow.textContent = '\u2014';
        link.append(arrow);
      }
    }
  });
}
