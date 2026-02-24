export default function decorate(block) {
  // Find the eyebrow paragraph (first <p> that is not a button container)
  const allP = block.querySelectorAll('p');
  allP.forEach((p) => {
    if (!p.querySelector('a') && !p.classList.contains('button-container')) {
      p.classList.add('eyebrow');
    }
  });

  // Add arrow SVG to button links
  const buttons = block.querySelectorAll('a.button');
  buttons.forEach((btn) => {
    btn.classList.add('ghost');
    const arrowSpan = document.createElement('span');
    arrowSpan.classList.add('button-arrow');
    arrowSpan.innerHTML = `<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4" aria-hidden="true">
      <path d="M30.8,23.6c2,2,2,5.1,0,7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1l18.7-18.7L1.5,8.5c-1.9-2-1.8-5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0L30.8,23.6z" fill="currentColor"/>
    </svg>`;
    btn.appendChild(arrowSpan);
  });
}
