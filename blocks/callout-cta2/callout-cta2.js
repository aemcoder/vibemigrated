export default function decorate(block) {
  // Find the single content column
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');
  if (!col) return;

  // Mark eyebrow paragraph
  const firstP = col.querySelector('p');
  if (firstP && !firstP.querySelector('a') && firstP.textContent.trim().length < 50) {
    firstP.classList.add('eyebrow');
  }

  // Wrap button link in a button wrapper
  const links = col.querySelectorAll('a');
  links.forEach((link) => {
    const parentP = link.closest('p');
    if (parentP) {
      parentP.classList.add('button-wrapper');
      link.classList.add('button', 'ghost');
      // Add arrow span
      const arrow = document.createElement('span');
      arrow.classList.add('button-arrow');
      arrow.textContent = '\u2192';
      link.appendChild(arrow);
    }
  });
}
