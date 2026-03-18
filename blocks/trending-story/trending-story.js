export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const leftCol = row.children[0];
  const rightCol = row.children[1];

  // Style left column as featured story
  if (leftCol) {
    leftCol.classList.add('trending-story-feature');

    // Wrap the picture in a div for styling
    const pic = leftCol.querySelector('picture');
    if (pic) {
      const parent = pic.closest('p') || pic.parentElement;
      const figure = document.createElement('div');
      figure.classList.add('feature-image');
      parent.insertBefore(figure, pic);
      figure.append(pic);
    }

    // Mark the last paragraph (no picture, no link) as category
    const paras = [...leftCol.querySelectorAll('p')];
    const lastP = paras[paras.length - 1];
    if (lastP && !lastP.querySelector('picture')) {
      lastP.classList.add('category');
    }
  }

  // Style right column as featured articles list
  if (rightCol) {
    rightCol.classList.add('trending-story-articles');

    const children = [...rightCol.children];
    const heading = children.find((el) => el.tagName === 'H2');

    // Collect everything that isn't the heading
    const content = children.filter((el) => el.tagName !== 'H2');

    // Group by picture boundaries: each picture starts a new card,
    // followed by up to 2 text elements (title + category).
    // Whatever remains after all cards is the CTA.
    const cards = [];
    let currentCard = null;

    for (let i = 0; i < content.length; i += 1) {
      const child = content[i];
      const hasPic = child.querySelector('picture') || child.tagName === 'PICTURE';

      if (hasPic) {
        if (currentCard) cards.push(currentCard);
        currentCard = { imageEl: child, textEls: [] };
      } else if (currentCard && currentCard.textEls.length < 2) {
        currentCard.textEls.push(child);
      } else {
        // Remaining content after all cards = CTA
        if (currentCard) {
          cards.push(currentCard);
          currentCard = null;
        }
        // Mark everything from here as CTA
        const ctaWrapper = document.createElement('div');
        ctaWrapper.classList.add('trending-story-cta');
        for (let j = i; j < content.length; j += 1) {
          const link = content[j].querySelector('a');
          if (link) {
            link.className = 'cta-button';
            const arrow = document.createElement('span');
            arrow.classList.add('cta-arrow');
            arrow.textContent = '\u203A';
            link.append(arrow);
            ctaWrapper.append(link);
          }
        }
        // Build the DOM
        const storyList = document.createElement('div');
        storyList.classList.add('story-list');
        cards.forEach((card) => {
          const cardEl = document.createElement('div');
          cardEl.classList.add('article-card');
          const imgWrap = document.createElement('div');
          imgWrap.classList.add('article-card-image');
          const pic = card.imageEl.querySelector('picture') || card.imageEl;
          imgWrap.append(pic);
          cardEl.append(imgWrap);
          const textWrap = document.createElement('div');
          textWrap.classList.add('article-card-text');
          card.textEls.forEach((tel, idx) => {
            // Second text element is the category
            if (idx === 1) tel.classList.add('category');
            textWrap.append(tel);
          });
          cardEl.append(textWrap);
          storyList.append(cardEl);
        });

        rightCol.textContent = '';
        if (heading) rightCol.append(heading);
        rightCol.append(storyList);
        rightCol.append(ctaWrapper);
        return; // done
      }
    }

    // If we exit the loop normally (no CTA found after cards)
    if (currentCard) cards.push(currentCard);

    const storyList = document.createElement('div');
    storyList.classList.add('story-list');
    cards.forEach((card) => {
      const cardEl = document.createElement('div');
      cardEl.classList.add('article-card');
      const imgWrap = document.createElement('div');
      imgWrap.classList.add('article-card-image');
      const pic = card.imageEl.querySelector('picture') || card.imageEl;
      imgWrap.append(pic);
      cardEl.append(imgWrap);
      const textWrap = document.createElement('div');
      textWrap.classList.add('article-card-text');
      card.textEls.forEach((tel, idx) => {
        if (idx === 1) tel.classList.add('category');
        textWrap.append(tel);
      });
      cardEl.append(textWrap);
      storyList.append(cardEl);
    });

    rightCol.textContent = '';
    if (heading) rightCol.append(heading);
    rightCol.append(storyList);
  }
}
