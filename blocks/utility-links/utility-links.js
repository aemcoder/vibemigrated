export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 1) {
    const cols = [...rows[0].children];
    block.classList.add(`utility-links-${cols.length}-cols`);

    // Identify column roles
    cols.forEach((col, index) => {
      const pic = col.querySelector('picture');
      const list = col.querySelector('ul, ol');
      const heading = col.querySelector('h1, h2, h3, h4, h5, h6');

      if (pic && !list && !heading) {
        col.classList.add('utility-links-logo');
      } else if (list) {
        col.classList.add('utility-links-nav');
        // Visually hide the heading (keep for accessibility)
        if (heading) {
          heading.classList.add('utility-links-sr-only');
        }
      } else {
        col.classList.add('utility-links-copyright');
      }
    });
  }
}
