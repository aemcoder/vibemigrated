export default function decorate(block) {
  // Get the single row with two columns (image + content)
  const row = block.querySelector(':scope > div');
  if (!row) return;

  row.classList.add('snack-wrap-promo-row');

  const columns = [...row.children];
  if (columns.length >= 2) {
    columns[0].classList.add('snack-wrap-promo-image');
    columns[1].classList.add('snack-wrap-promo-content');
  }

  // Style the CTA link as a button
  const ctaLink = block.querySelector('.snack-wrap-promo-content > p:last-child a');
  if (ctaLink) {
    ctaLink.classList.add('snack-wrap-promo-cta');
  }
}
