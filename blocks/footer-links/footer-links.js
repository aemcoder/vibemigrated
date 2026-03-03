export default function decorate(block) {
  // Find all direct children divs and tag them with semantic classes
  const children = [...block.children];

  children.forEach((row) => {
    const text = row.textContent.trim();

    // Copyright row: starts with ©
    if (text.startsWith('©')) {
      row.classList.add('footer-links-copyright');
      return;
    }

    // Links row: contains multiple <a> tags
    const links = row.querySelectorAll('a');
    if (links.length > 3) {
      row.classList.add('footer-links-nav');
      return;
    }

    // Partner logo row: contains an img
    const img = row.querySelector('img');
    if (img) {
      row.classList.add('footer-links-logo');
      return;
    }

    // Supporting copy: everything else (trademark notice)
    row.classList.add('footer-links-notice');
  });
}
