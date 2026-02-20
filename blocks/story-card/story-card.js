export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols[0]) cols[0].classList.add('story-card-feature');
  if (cols[1]) {
    cols[1].classList.add('story-card-articles');

    // Detach the CTA button (last button-container) before grouping
    // so it doesn't get absorbed into an article card
    let ctaElement = null;
    const lastChild = cols[1].lastElementChild;
    if (lastChild && lastChild.classList
      && lastChild.classList.contains('button-container')) {
      ctaElement = lastChild;
      cols[1].removeChild(ctaElement);
    }

    // Group picture + following text elements into article cards
    const elements = [...cols[1].children];
    let i = 0;

    while (i < elements.length) {
      const el = elements[i];
      const hasPicture = (el.tagName === 'PICTURE')
        || (el.querySelector && el.querySelector('picture'));

      if (hasPicture) {
        const card = document.createElement('div');
        card.classList.add('story-card-article');

        // Insert card before the current element, move picture into it
        el.parentNode.insertBefore(card, el);
        card.appendChild(el);
        i += 1;

        // Create text wrapper for the remaining card content
        const textWrap = document.createElement('div');
        textWrap.classList.add('story-card-article-text');

        // Collect following p / button-container until next picture or heading
        while (i < elements.length) {
          const next = elements[i];
          const nextHasPic = (next.tagName === 'PICTURE')
            || (next.querySelector && next.querySelector('picture'));
          if (nextHasPic || next.tagName === 'H2') break;
          textWrap.appendChild(next);
          i += 1;
        }

        if (textWrap.children.length) {
          card.appendChild(textWrap);
        }
      } else {
        i += 1;
      }
    }

    // Re-append the CTA button as a direct child of the articles column
    if (ctaElement) {
      cols[1].appendChild(ctaElement);
    }
  }
}
