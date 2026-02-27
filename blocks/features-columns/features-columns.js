export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`features-columns-${cols.length}-cols`);

  // Process each column
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // Ensure images are properly wrapped
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('features-columns-img-col');
        }
      }

      // Style CTA links - prevent button decoration and add arrow
      col.querySelectorAll('p > a').forEach((link) => {
        const p = link.closest('p');
        if (p && p.children.length === 1 && p.textContent.trim() === link.textContent.trim()) {
          p.classList.add('features-columns-cta');
          link.classList.remove('button', 'primary', 'secondary', 'accent');
          // Add arrow if not already present
          if (!link.textContent.includes('>') && !link.textContent.includes('›')) {
            link.innerHTML = `${link.innerHTML} &rsaquo;`;
          }
        }
      });
    });
  });
}
