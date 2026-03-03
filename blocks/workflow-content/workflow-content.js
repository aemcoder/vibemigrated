export default function decorate(block) {
  // Get the single row with two columns: text and image
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('workflow-content-text');
    cols[1].classList.add('workflow-content-media');
  }

  // Style the CTA link as a ghost button
  const link = block.querySelector('a');
  if (link) {
    link.classList.add('workflow-content-cta');
    // Add arrow icon after the link text
    const arrow = document.createElement('span');
    arrow.classList.add('workflow-content-arrow');
    arrow.innerHTML = `<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4" width="12" height="12"><path d="M30.8,23.6c2,2,2,5.1,0,7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1l18.7-18.7L1.5,8.5c-1.9-2-1.8-5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0L30.8,23.6z" fill="currentColor"/></svg>`;
    link.appendChild(arrow);
  }
}
