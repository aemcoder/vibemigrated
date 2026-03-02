export default function decorate(block) {
  const rows = [...block.children];

  // Tag each row with a role class — no DOM restructuring
  if (rows[0]) rows[0].classList.add('trending-story-main');
  if (rows[1]) rows[1].classList.add('trending-story-section-heading');

  // Tag article card rows
  for (let i = 2; i < rows.length - 1; i++) {
    if (rows[i]) rows[i].classList.add('trending-story-card');
  }

  // Tag CTA row
  if (rows.length > 2) {
    rows[rows.length - 1].classList.add('trending-story-cta');
  }
}
