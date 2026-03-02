export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    row.classList.add('grid-item', `grid-item-${index}`);

    const cols = [...row.children];
    if (cols.length >= 2) {
      const imgCol = cols[0];
      const textCol = cols[1];

      imgCol.classList.add('grid-item-image');
      textCol.classList.add('grid-item-content');

      // Set up image as background
      const img = imgCol.querySelector('img');
      if (img) {
        const src = img.currentSrc || img.src;
        row.style.backgroundImage = `url('${src}')`;
        row.style.backgroundSize = 'cover';
        row.style.backgroundPosition = 'center';
        row.classList.add('has-image');
        imgCol.style.display = 'none';
      }

      // Check if this is the stats card (no image, has a large number)
      if (!img && textCol.textContent.match(/\b\d{2,}\b/)) {
        row.classList.add('stats-card');
      }

      // Wrap CTA links
      const links = textCol.querySelectorAll('a');
      links.forEach((link) => {
        link.classList.add('grid-cta');
      });
    }
  });
}
