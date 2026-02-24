export default function decorate(block) {
  // Get the single content cell
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');

  if (!cell) return;

  // Find the eyebrow (first strong/bold paragraph)
  const eyebrowP = cell.querySelector('p > strong');
  if (eyebrowP) {
    const eyebrowEl = document.createElement('span');
    eyebrowEl.classList.add('eyebrow');
    eyebrowEl.textContent = eyebrowP.textContent;
    eyebrowP.parentElement.replaceWith(eyebrowEl);
  }

  // Find the CTA button link and add arrow class
  const buttonContainer = cell.querySelector('.button-container');
  if (buttonContainer) {
    const link = buttonContainer.querySelector('a');
    if (link) {
      link.classList.add('button', 'ghost');
      // Replace text arrow with SVG arrow
      const text = link.textContent.replace(/\s*→\s*$/, '');
      link.innerHTML = `<span class="button-text">${text}</span><span class="button-arrow"><svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4"><path d="M30.8,23.6c2,2,2,5.1,0,7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1c0,0,0,0,0,0l18.7-18.7L1.5,8.5c-1.9-2-1.8-5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0C8.6,1.4,30.8,23.6,30.8,23.6z"/></svg></span>`;
    }
  }
}
