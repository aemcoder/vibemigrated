export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`competition-section-${cols.length}-cols`);

  // Remove button decoration from CTA links — they should be plain text links
  block.querySelectorAll('.button-wrapper').forEach((wrapper) => {
    wrapper.classList.remove('button-wrapper');
    const btn = wrapper.querySelector('.button');
    if (btn) btn.classList.remove('button', 'primary', 'secondary', 'accent');
  });

  // Setup image wrappers
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('competition-section-img-col');
        }
      }
    });
  });
}
