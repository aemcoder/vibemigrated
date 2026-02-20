export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // Row 0 is the title section, remaining rows are mosaic columns
  const titleRow = rows[0];
  const mosaicRows = rows.slice(1);

  // Build title section
  const titleSection = document.createElement('div');
  titleSection.className = 'customers-testimonials-title';

  const titleCol = titleRow.querySelector(':scope > div');
  if (titleCol) {
    // Find eyebrow (em text)
    const eyebrowEl = titleCol.querySelector('p em');
    if (eyebrowEl) {
      const eyebrow = document.createElement('span');
      eyebrow.className = 'customers-testimonials-eyebrow';
      eyebrow.textContent = eyebrowEl.textContent;
      titleSection.append(eyebrow);
      eyebrowEl.closest('p').remove();
    }

    // Move heading
    const heading = titleCol.querySelector('h2');
    if (heading) {
      heading.className = 'customers-testimonials-heading';
      titleSection.append(heading);
    }

    // Find CTA link
    const ctaLink = titleCol.querySelector('p a');
    if (ctaLink) {
      const btnWrap = document.createElement('div');
      btnWrap.className = 'customers-testimonials-cta';
      ctaLink.className = 'customers-testimonials-button';

      // Add arrow
      const arrow = document.createElement('span');
      arrow.className = 'customers-testimonials-arrow';
      arrow.innerHTML = '&#8594;';
      ctaLink.append(arrow);

      btnWrap.append(ctaLink);
      titleSection.append(btnWrap);
    }
  }

  // Build mosaic grid
  const mosaicGrid = document.createElement('div');
  mosaicGrid.className = 'customers-testimonials-mosaic';

  mosaicRows.forEach((row, i) => {
    const col = document.createElement('div');
    const images = row.querySelectorAll('picture');
    const isDevice = images.length === 1 && i === Math.floor(mosaicRows.length / 2);

    col.className = isDevice
      ? 'customers-testimonials-column customers-testimonials-device'
      : 'customers-testimonials-column';

    images.forEach((pic) => {
      const card = document.createElement('div');
      card.className = 'customers-testimonials-card';
      card.append(pic);
      col.append(card);
    });

    mosaicGrid.append(col);
  });

  // Clear and rebuild block
  block.textContent = '';
  block.append(titleSection);
  block.append(mosaicGrid);
}
