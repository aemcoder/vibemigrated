export default function decorate(block) {
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('results-cards-card');
    [...card.children].forEach((col, index) => {
      if (index === 0) {
        col.classList.add('results-cards-card-image');
      } else {
        col.classList.add('results-cards-card-body');
        // Mark the stat pretitle (first paragraph before h2)
        const h2 = col.querySelector('h2');
        if (h2 && h2.previousElementSibling && h2.previousElementSibling.tagName === 'P') {
          h2.previousElementSibling.classList.add('results-cards-card-stat');
        }
        // Mark the CTA link paragraph
        const linkP = [...col.querySelectorAll('p')].find((p) => p.querySelector('a') && !p.classList.contains('results-cards-card-stat'));
        if (linkP) {
          linkP.classList.add('results-cards-card-cta');
        }
      }
    });
  });
}
