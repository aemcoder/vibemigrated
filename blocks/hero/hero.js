export default async function decorate(block) {
  const rows = [...block.children];

  // Row 0: background image
  // Row 1: heading + strapline + CTA
  const bgRow = rows[0];
  const contentRow = rows[1];

  // Extract background image
  const bgImg = bgRow?.querySelector('img');

  // Extract content elements
  const h1 = contentRow?.querySelector('h1');
  const paragraphs = contentRow ? [...contentRow.querySelectorAll('p')] : [];

  // Identify strapline (first p without an anchor) and CTA (p with anchor)
  let straplineEl = null;
  let ctaEl = null;

  for (const p of paragraphs) {
    const link = p.querySelector('a');
    if (link) {
      ctaEl = p;
    } else if (!straplineEl && p.textContent.trim()) {
      straplineEl = p;
    }
  }

  // Clear the block
  block.textContent = '';

  // Build background layer
  if (bgImg) {
    const bgDiv = document.createElement('div');
    bgDiv.className = 'hero-bg';
    bgImg.setAttribute('loading', 'eager');
    bgDiv.appendChild(bgImg);
    block.appendChild(bgDiv);
  }

  // Build gradient overlay
  const overlay = document.createElement('div');
  overlay.className = 'hero-overlay';
  block.appendChild(overlay);

  // Build content wrapper
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'hero-content-wrapper';

  const contentDiv = document.createElement('div');
  contentDiv.className = 'hero-content';

  if (h1) {
    contentDiv.appendChild(h1);
  }

  if (straplineEl) {
    straplineEl.className = 'hero-strapline';
    contentDiv.appendChild(straplineEl);
  }

  if (ctaEl) {
    ctaEl.className = 'hero-cta';
    // Remove EDS auto-applied button classes for custom styling
    const link = ctaEl.querySelector('a');
    if (link) {
      link.classList.remove('button', 'primary', 'secondary');
    }
    contentDiv.appendChild(ctaEl);
  }

  contentWrapper.appendChild(contentDiv);
  block.appendChild(contentWrapper);
}
