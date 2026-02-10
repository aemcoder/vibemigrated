export default function decorate(block) {
  const rows = [...block.children];

  // First row is the featured story
  if (rows[0]) {
    rows[0].classList.add('featured-story');
  }

  // Second row is the articles section
  if (rows[1]) {
    rows[1].classList.add('articles-section');

    const articleDivs = [...rows[1].children];
    articleDivs.forEach((div, index) => {
      // Skip first (heading) and last (CTA) divs
      if (index === 0) {
        div.classList.add('section-heading');
        return;
      }

      if (index === articleDivs.length - 1) {
        div.classList.add('cta');
        return;
      }

      // This is an article card
      const picture = div.querySelector('picture');
      if (picture) {
        div.classList.add('article-card');

        // Apply flex directly
        div.style.display = 'flex';
        div.style.flexDirection = 'row';
        div.style.flexWrap = 'wrap';
        div.style.gap = '15px';
        div.style.alignItems = 'flex-start';
        div.style.marginBottom = '20px';

        // Style the picture
        picture.style.flex = '0 0 200px';
        picture.style.width = '200px';

        const img = picture.querySelector('img');
        if (img) {
          img.style.width = '200px';
          img.style.height = 'auto';
          img.style.display = 'block';
        }

        // Create a text container for the paragraphs
        const textContainer = document.createElement('div');
        textContainer.classList.add('card-text');
        textContainer.style.flex = '1';
        textContainer.style.minWidth = '200px';

        // Move paragraphs to text container
        const paragraphs = [...div.querySelectorAll('p')];
        paragraphs.forEach((p) => textContainer.appendChild(p));
        div.appendChild(textContainer);
      }
    });
  }
}
