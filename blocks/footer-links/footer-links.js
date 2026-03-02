export default function decorate(block) {
  const rows = [...block.children];

  // Row 0: Copyright
  if (rows[0]) {
    rows[0].classList.add('footer-links-copyright');
  }

  // Row 1: Quick links
  if (rows[1]) {
    rows[1].classList.add('footer-links-nav');
    // Convert <p><a> into a flat link list
    const cell = rows[1].querySelector(':scope > div');
    if (cell) {
      const links = [...cell.querySelectorAll('a')];
      const nav = document.createElement('nav');
      nav.setAttribute('aria-label', 'Footer navigation');
      links.forEach((a) => {
        nav.appendChild(a);
      });
      cell.replaceChildren(nav);
    }
  }

  // Row 2: Supporting copy / trademark
  if (rows[2]) {
    rows[2].classList.add('footer-links-trademark');
  }

  // Row 3: Logo
  if (rows[3]) {
    rows[3].classList.add('footer-links-logo');
  }
}
