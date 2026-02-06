/**
 * Decorates the footer-bottom block.
 * Footer bottom region with logo, utility links, and copyright.
 * @param {Element} block The footer-bottom block element
 */
export default function decorate(block) {
  const rows = [...block.children];

  // First row: Logo
  if (rows[0]) {
    rows[0].classList.add('footer-bottom-logo');
    const picture = rows[0].querySelector('picture');
    if (picture) {
      picture.classList.add('footer-bottom-logo-image');
    }
  }

  // Second row: Utility links
  if (rows[1]) {
    rows[1].classList.add('footer-bottom-links');
    const links = rows[1].querySelectorAll('a');
    links.forEach((link) => {
      link.classList.add('footer-bottom-link');
    });
  }

  // Third row: Copyright
  if (rows[2]) {
    rows[2].classList.add('footer-bottom-copyright');
  }
}
