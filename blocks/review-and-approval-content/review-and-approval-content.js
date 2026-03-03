export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    row.classList.add('rac-row');
    const cols = [...row.children];

    cols.forEach((col) => {
      const pictures = col.querySelectorAll(':scope > picture');
      const hasHeadings = col.querySelector('h2, h3');

      if (pictures.length > 0 && !hasHeadings) {
        col.classList.add('media-col');
        const pics = [...pictures];
        if (pics.length >= 2) {
          pics[0].classList.add('bg-image');
          pics[1].classList.add('fg-image');
        }
      } else {
        col.classList.add('text-col');

        // Identify eyebrow (first p, all-caps, no links)
        const firstP = col.querySelector(':scope > p:first-child');
        if (
          firstP
          && !firstP.querySelector('a, picture')
          && firstP.textContent.trim().length < 30
        ) {
          const text = firstP.textContent.trim();
          if (text === text.toUpperCase() && text.length > 1) {
            firstP.classList.add('eyebrow');
          }
        }

        // Group h3 + following p siblings into tout divs
        const h3s = [...col.querySelectorAll(':scope > h3')];
        h3s.forEach((h3) => {
          const tout = document.createElement('div');
          tout.classList.add('tout');
          h3.parentNode.insertBefore(tout, h3);
          tout.appendChild(h3);

          // Move following p siblings into tout until next h3, tout, or button-container
          let next = tout.nextElementSibling;
          while (next) {
            if (next.tagName === 'H3' || next.classList.contains('tout')) break;
            if (next.classList.contains('button-container')) break;
            if (next.tagName === 'P' && next.querySelector('a.button')) break;
            const sibling = next;
            next = next.nextElementSibling;
            tout.appendChild(sibling);
          }
        });
      }
    });
  });
}
