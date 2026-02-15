export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  const hasH1 = block.querySelector('h1');
  const hasH2 = block.querySelector('h2');

  if (hasH1) {
    // Banner hero: full-width background image + h1 overlay
    block.classList.add('hero-banner');
    const imageRow = rows[0];
    const textRow = rows[1];
    imageRow.classList.add('hero-banner-image');
    textRow.classList.add('hero-banner-content');
  } else if (hasH2 && rows.length === 2) {
    // Section hero: full-width background image + h2/description/CTA overlay
    // Used for therapy area sections, landing page feature panels
    block.classList.add('hero-section');
    const imageRow = rows[0];
    const textRow = rows[1];
    imageRow.classList.add('hero-section-image');
    textRow.classList.add('hero-section-content');

    // Make the CTA link a button
    const lastP = textRow.querySelector('p:last-child');
    if (lastP) {
      const link = lastP.querySelector('a');
      if (link) {
        link.classList.add('button', 'primary');
      }
    }
  } else {
    // Trending story hero: featured + sidebar stories
    block.classList.add('hero-trending-layout');

    const featured = rows[0];
    featured.classList.add('hero-featured');

    const sidebar = document.createElement('div');
    sidebar.classList.add('hero-sidebar');

    if (rows[1]) {
      rows[1].classList.add('hero-trending');
      const heading = rows[1].querySelector('h2');
      if (heading) {
        sidebar.appendChild(heading);
      }
      sidebar.appendChild(rows[1]);
    }

    if (rows[2]) {
      rows[2].classList.add('hero-trending');
      sidebar.appendChild(rows[2]);
    }

    if (rows[3]) {
      rows[3].classList.add('hero-cta');
      const link = rows[3].querySelector('a');
      if (link) {
        link.classList.add('button', 'primary');
      }
      sidebar.appendChild(rows[3]);
    }

    while (block.firstChild) block.removeChild(block.firstChild);
    block.appendChild(featured);
    block.appendChild(sidebar);
  }
}
