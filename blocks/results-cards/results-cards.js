export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      div.className = 'results-cards-card-body';
      // Mark the first <p> as the stat
      const firstP = div.querySelector('p');
      if (firstP && !firstP.querySelector('picture') && !firstP.querySelector('a')) {
        firstP.classList.add('results-cards-stat');
        // Insert separator after stat
        const sep = document.createElement('div');
        sep.className = 'results-cards-separator';
        firstP.after(sep);
      }
      // Mark image wrapper
      const imgP = div.querySelector('p > picture');
      if (imgP) {
        imgP.closest('p').classList.add('results-cards-image-wrap');
      }
      // Mark CTA link
      const ctaP = div.querySelector('p > a');
      if (ctaP) {
        ctaP.closest('p').classList.add('results-cards-cta');
      }
    });
    ul.append(li);
  });
  block.replaceChildren(ul);
}
