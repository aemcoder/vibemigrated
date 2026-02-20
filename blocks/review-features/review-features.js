export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row, i) => {
    row.classList.add('review-features-row');
    if (i % 2 === 0) {
      row.classList.add('text-left');
    } else {
      row.classList.add('text-right');
    }

    const cols = [...row.children];
    cols.forEach((col) => {
      const imgs = col.querySelectorAll('picture');
      const hasHeading = col.querySelector('h2, h3');

      if (imgs.length > 0 && !hasHeading) {
        col.classList.add('review-features-media');
        const pictures = [...imgs];
        if (pictures.length >= 2) {
          pictures[0].classList.add('media-background');
          pictures[1].classList.add('media-foreground');
        } else if (pictures.length === 1) {
          pictures[0].classList.add('media-background');
        }
      } else {
        col.classList.add('review-features-text');
        const em = col.querySelector('em');
        if (em) {
          const eyebrowP = em.closest('p');
          if (eyebrowP) eyebrowP.classList.add('eyebrow');
        }

        const h3s = col.querySelectorAll('h3');
        h3s.forEach((h3) => {
          const wrapper = document.createElement('div');
          wrapper.classList.add('feature-item');
          h3.parentNode.insertBefore(wrapper, h3);
          wrapper.appendChild(h3);
          let next = wrapper.nextElementSibling;
          while (next && next.tagName !== 'H3' && !next.classList.contains('button-wrapper')) {
            const toMove = next;
            next = next.nextElementSibling;
            wrapper.appendChild(toMove);
          }
        });
      }
    });
  });
}
