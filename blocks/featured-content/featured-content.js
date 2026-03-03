export default function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');
  rows.forEach((row) => {
    row.classList.add('featured-content-row');
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length >= 2) {
      cols[0].classList.add('featured-content-image');
      cols[1].classList.add('featured-content-body');

      const paragraphs = cols[1].querySelectorAll('p');
      if (paragraphs.length >= 1) paragraphs[0].classList.add('featured-content-breadcrumb');
      if (paragraphs.length >= 2) paragraphs[1].classList.add('featured-content-author');
      if (paragraphs.length >= 3) paragraphs[2].classList.add('featured-content-meta');
    }
  });
}
