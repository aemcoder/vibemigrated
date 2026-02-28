export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  const row = rows[0];
  const cols = [...row.children];
  if (cols.length < 2) return;

  // Label columns
  cols[0].classList.add('navigation-links-image');
  cols[1].classList.add('navigation-links-content');

  // Find and label breadcrumb (first paragraph containing links)
  const paragraphs = cols[1].querySelectorAll('p');
  paragraphs.forEach((p, index) => {
    if (index === 0 && p.querySelector('a')) {
      p.classList.add('navigation-links-breadcrumb');
      // Add chevron separators between links
      const links = [...p.querySelectorAll('a')];
      for (let i = links.length - 1; i > 0; i -= 1) {
        const chevron = document.createElement('span');
        chevron.classList.add('navigation-links-chevron');
        chevron.setAttribute('aria-hidden', 'true');
        links[i].before(chevron);
      }
    }
  });

  // Find and label metadata paragraphs (after the heading)
  const heading = cols[1].querySelector('h1, h2, h3');
  if (heading) {
    let sibling = heading.nextElementSibling;
    while (sibling) {
      if (sibling.tagName === 'P') {
        sibling.classList.add('navigation-links-meta');
      }
      sibling = sibling.nextElementSibling;
    }
  }
}
