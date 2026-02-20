export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 1) return;

  // First row contains image (col1) and content (col2)
  const row = rows[0];
  const cols = [...row.children];

  if (cols.length >= 2) {
    const mediaCol = cols[0];
    const contentCol = cols[1];

    mediaCol.classList.add('workflow-features-grid-media');
    contentCol.classList.add('workflow-features-grid-content');

    // Find the image and wrap it for proper background treatment
    const picture = mediaCol.querySelector('picture');
    if (picture) {
      picture.classList.add('workflow-features-grid-bg-picture');
    }

    // Style the CTA button
    const links = contentCol.querySelectorAll('a');
    links.forEach((link) => {
      link.classList.add('workflow-features-grid-cta');
    });
  }
}
