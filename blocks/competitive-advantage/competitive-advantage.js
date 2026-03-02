export default function decorate(block) {
  /* convert each row into a card */
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('competitive-advantage-card');

    const cols = [...card.children];
    if (cols.length >= 2) {
      cols[0].classList.add('competitive-advantage-image');
      cols[1].classList.add('competitive-advantage-body');

      /* unwrap button-wrapper so link stays as plain text link */
      const buttonWrappers = cols[1].querySelectorAll('.button-wrapper');
      buttonWrappers.forEach((wrapper) => {
        const link = wrapper.querySelector('a');
        if (link) {
          link.classList.remove('button', 'primary', 'secondary', 'accent');
          link.classList.add('competitive-advantage-cta');
          wrapper.replaceWith(link);
        }
      });
    }
  });
}
