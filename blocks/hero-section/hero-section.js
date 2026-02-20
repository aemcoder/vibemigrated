export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  let picture = null;
  let contentCol = null;

  if (cols.length >= 2) {
    picture = cols[0].querySelector('picture');
    contentCol = cols[1];
  } else if (cols.length === 1) {
    picture = cols[0].querySelector('picture');
    contentCol = cols[0];
  }

  // Set background image from picture element
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      block.style.backgroundImage = `url(${img.src})`;
    }
    picture.remove();
  }

  // Build content wrapper
  const content = document.createElement('div');
  content.className = 'hero-section-content';

  if (contentCol) {
    while (contentCol.firstChild) {
      content.appendChild(contentCol.firstChild);
    }
  }

  // Clear block and rebuild structure
  block.textContent = '';
  block.appendChild(content);

  // Add arrow icon to CTA links
  const ctas = content.querySelectorAll('a');
  ctas.forEach((cta) => {
    cta.classList.add('hero-section-cta');
    const arrow = document.createElement('span');
    arrow.className = 'hero-section-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '›';
    cta.appendChild(arrow);
  });
}
