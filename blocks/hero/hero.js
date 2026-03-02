export default function decorate(block) {
  // Get the first (and only) row
  const row = block.children[0];
  if (!row) return;

  const col = row.children[0];
  if (!col) return;

  // Find the picture element and promote it as background
  const picture = col.querySelector('picture');
  if (picture) {
    // Move picture out of the content flow into the block root as background
    block.prepend(picture);
    // Remove the now-empty paragraph wrapper if it exists
    const emptyP = col.querySelector('p:empty');
    if (emptyP) emptyP.remove();
  }

  // Wrap remaining content in a content container
  const content = document.createElement('div');
  content.className = 'hero-content';

  // Move all remaining children from column into content wrapper
  while (col.firstChild) {
    content.appendChild(col.firstChild);
  }

  // Find the CTA link and add button styling
  const cta = content.querySelector('a');
  if (cta) {
    cta.classList.add('hero-cta');
    // Wrap in a CTA container
    const ctaWrapper = cta.closest('p') || cta.parentElement;
    if (ctaWrapper) {
      ctaWrapper.classList.add('hero-cta-wrapper');
    }
  }

  // Find strapline (paragraph after h1, before CTA)
  const h1 = content.querySelector('h1');
  if (h1) {
    const nextSibling = h1.nextElementSibling;
    if (nextSibling && nextSibling.tagName === 'P' && !nextSibling.querySelector('a')) {
      nextSibling.classList.add('hero-strapline');
    }
  }

  // Clear original content and rebuild
  block.textContent = '';
  if (picture) block.appendChild(picture);
  block.appendChild(content);
}
