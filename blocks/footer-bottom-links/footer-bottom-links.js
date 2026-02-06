export default function decorate(block) {
  // Get the content row
  const row = block.firstElementChild;
  if (!row) return;

  // Find the logo picture/image
  const logo = row.querySelector('picture, img');
  if (logo) {
    const logoWrapper = document.createElement('div');
    logoWrapper.classList.add('footer-bottom-links-logo');
    if (logo.tagName === 'PICTURE') {
      logoWrapper.appendChild(logo);
    } else {
      const picture = logo.closest('picture');
      if (picture) {
        logoWrapper.appendChild(picture);
      } else {
        logoWrapper.appendChild(logo);
      }
    }
    row.insertBefore(logoWrapper, row.firstChild);
  }

  // Find and enhance the links list
  const ul = row.querySelector('ul');
  if (ul) {
    ul.classList.add('footer-bottom-links-nav');
  }

  // Find and enhance copyright paragraph
  const paragraphs = row.querySelectorAll('p');
  paragraphs.forEach((p) => {
    const text = p.textContent.trim();
    if (text.includes('©') || text.toLowerCase().includes('copyright') || /\d{4}/.test(text)) {
      p.classList.add('footer-bottom-links-copyright');
    }
  });
}
