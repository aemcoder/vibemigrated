export default function decorate(block) {
  // Get all rows
  const rows = [...block.children];

  // First row: background image
  const bgRow = rows[0];
  if (bgRow) {
    const pic = bgRow.querySelector('picture');
    if (pic) {
      bgRow.classList.add('callout-cta-background-bg');
      pic.classList.add('callout-cta-background-bg-picture');
    }
  }

  // Second row: heading + CTA content
  const contentRow = rows[1];
  if (contentRow) {
    contentRow.classList.add('callout-cta-background-content');
  }

  // Third row (optional): sub-card with label + description
  const subRow = rows[2];
  if (subRow) {
    subRow.classList.add('callout-cta-background-subcard');
  }

  // Ensure links styled as buttons get the proper class
  block.querySelectorAll('.button-wrapper a').forEach((a) => {
    if (!a.classList.contains('button')) {
      a.classList.add('button');
    }
  });
}
