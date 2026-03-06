export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('cards-card');
    const columns = [...row.children];
    if (columns[0]) {
      columns[0].classList.add('cards-card-image');
    }
    if (columns[1]) {
      columns[1].classList.add('cards-card-body');
      // Mark first paragraph (before heading) as breadcrumb
      const h2 = columns[1].querySelector('h2');
      if (h2) {
        const prev = h2.previousElementSibling;
        if (prev && prev.tagName === 'P') {
          prev.classList.add('cards-breadcrumb');
        }
        // Mark paragraphs after heading as metadata
        let next = h2.nextElementSibling;
        while (next) {
          if (next.tagName === 'P') {
            next.classList.add('cards-meta');
          }
          next = next.nextElementSibling;
        }
      }
    }
  });
}
