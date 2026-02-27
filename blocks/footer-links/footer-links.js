export default function decorate(block) {
  // Find the content cell
  const cell = block.querySelector(':scope > div > div');
  if (!cell) return;

  // Get all paragraphs
  const paragraphs = cell.querySelectorAll('p');

  paragraphs.forEach((p) => {
    // Copyright line
    if (p.textContent.includes('©')) {
      p.classList.add('footer-links-copyright');
    }

    // Links paragraph - contains multiple <a> tags
    const links = p.querySelectorAll('a');
    if (links.length > 3) {
      p.classList.add('footer-links-nav');
    }

    // Trademark line
    if (p.querySelector('em') && p.textContent.includes('trademark')) {
      p.classList.add('footer-links-trademark');
    }

    // Logo
    if (p.querySelector('picture')) {
      p.classList.add('footer-links-logo');
    }
  });
}
