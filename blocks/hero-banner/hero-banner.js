export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length < 2) return;

  const imageCol = cols[0];
  const contentCol = cols[1];

  imageCol.classList.add('hero-banner-image');
  contentCol.classList.add('hero-banner-content');

  // Style the CTA links
  const links = contentCol.querySelectorAll('a');
  if (links.length > 0) {
    links[0].classList.add('hero-banner-cta-primary');
  }
  if (links.length > 1) {
    links[1].classList.add('hero-banner-cta-secondary');
  }

  // Add class to the CTA wrapper div
  const actionDivs = contentCol.querySelectorAll(':scope > div');
  actionDivs.forEach((div) => {
    if (div.querySelector('a')) {
      div.classList.add('hero-banner-actions');
    }
  });
}
