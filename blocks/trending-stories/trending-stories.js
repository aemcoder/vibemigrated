export default async function decorate(block) {
  const rows = [...block.children];

  // Build the two-column layout container
  const layout = document.createElement('div');
  layout.className = 'layout';

  const featureCol = document.createElement('div');
  featureCol.className = 'feature-col';

  const sidebarCol = document.createElement('div');
  sidebarCol.className = 'sidebar-col';

  rows.forEach((row) => {
    const cells = [...row.children];
    const type = cells[0]?.textContent?.trim().toLowerCase();

    if (type === 'feature') {
      // Feature story: cells[1] = heading + image, cells[2] = title + category
      const heading = cells[1]?.querySelector('h2');
      const img = cells[1]?.querySelector('img');
      const titleP = cells[2]?.querySelector('p:first-child');
      const categoryP = cells[2]?.querySelector('p:last-child');

      if (heading) featureCol.appendChild(heading);

      if (img) {
        const imgWrap = document.createElement('div');
        imgWrap.className = 'image-wrapper';
        const pic = img.closest('picture') || img;
        imgWrap.appendChild(pic);
        featureCol.appendChild(imgWrap);
      }

      if (titleP) {
        const textWrap = document.createElement('div');
        textWrap.className = 'text-wrapper';
        textWrap.appendChild(titleP);
        featureCol.appendChild(textWrap);
      }

      if (categoryP && categoryP !== titleP) {
        categoryP.className = 'category-link';
        featureCol.appendChild(categoryP);
      }
    } else if (type === 'sidebar') {
      // Sidebar heading: cells[1] has the h2
      const heading = cells[1]?.querySelector('h2');
      if (heading) sidebarCol.appendChild(heading);
    } else if (type === 'story') {
      // Story card: cells[1] = image, cells[2] = title + category
      const card = document.createElement('div');
      card.className = 'story-card';

      const img = cells[1]?.querySelector('img');
      if (img) {
        const imgWrap = document.createElement('div');
        imgWrap.className = 'image-wrapper';
        const pic = img.closest('picture') || img;
        imgWrap.appendChild(pic);
        card.appendChild(imgWrap);
      }

      const textWrap = document.createElement('div');
      textWrap.className = 'text-wrapper';
      const titleP = cells[2]?.querySelector('p:first-child');
      const categoryP = cells[2]?.querySelector('p:last-child');
      if (titleP) textWrap.appendChild(titleP);
      if (categoryP && categoryP !== titleP) {
        categoryP.className = 'category-link';
        textWrap.appendChild(categoryP);
      }
      card.appendChild(textWrap);

      sidebarCol.appendChild(card);
    } else if (type === 'cta') {
      // CTA button row
      const ctaWrap = document.createElement('div');
      ctaWrap.className = 'cta-wrapper';
      const link = cells[1]?.querySelector('a');
      if (link) {
        ctaWrap.appendChild(link);
        sidebarCol.appendChild(ctaWrap);
      }
    }
  });

  layout.appendChild(featureCol);
  layout.appendChild(sidebarCol);

  // Clear original rows and append layout
  block.textContent = '';
  block.appendChild(layout);
}
