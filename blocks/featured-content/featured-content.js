export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  const cols = [...row.children];
  if (cols.length < 2) return;

  // Mark image column and text column
  cols[0].classList.add('featured-content-image');
  cols[1].classList.add('featured-content-text');

  // Wrap breadcrumb links in a nav element for semantics
  const firstP = cols[1].querySelector('p');
  if (firstP && firstP.querySelectorAll('a').length >= 1) {
    firstP.classList.add('featured-content-breadcrumb');
  }

  // Mark metadata paragraphs (author + date lines after the heading)
  const h2 = cols[1].querySelector('h2');
  if (h2) {
    let sibling = h2.nextElementSibling;
    while (sibling) {
      if (sibling.tagName === 'P') {
        sibling.classList.add('featured-content-meta');
      }
      sibling = sibling.nextElementSibling;
    }
  }

  // Make the image fill the container
  const img = cols[0].querySelector('img');
  if (img) {
    img.classList.add('featured-content-cover');
  }
}
