export default function decorate(block) {
  // Each row in the block is a card
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('save-recipes-cta-card');
    const cols = [...row.children];
    if (cols.length > 0) {
      cols[0].classList.add('save-recipes-cta-card-body');

      // Find eyebrow paragraph
      const eyebrow = cols[0].querySelector('p.eyebrow');
      if (eyebrow) {
        eyebrow.classList.add('save-recipes-cta-eyebrow');
      }

      // Find the CTA link
      const linkP = cols[0].querySelector('p > a');
      if (linkP) {
        const ctaWrapper = linkP.closest('p');
        ctaWrapper.classList.add('save-recipes-cta-link');
        // Remove button class - we want a text link style, not a button
        linkP.classList.remove('button');
      }
    }
  });
}
