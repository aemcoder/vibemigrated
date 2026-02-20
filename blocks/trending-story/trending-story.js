export default function decorate(block) {
  // Structure: The block expects rows where:
  // Row 1: Featured story image | Featured story title + category link
  // Row 2: Featured article 1 image | Featured article 1 title + category link
  // Row 3: Featured article 2 image | Featured article 2 title + category link
  // Row 4 (optional): CTA button

  const rows = [...block.children];
  if (rows.length < 1) return;

  // Create the two-column layout wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'trending-story-wrapper';

  // Left column: featured story (first row)
  const leftCol = document.createElement('div');
  leftCol.className = 'trending-story-feature';

  const featureTitle = document.createElement('h2');
  featureTitle.className = 'trending-story-section-title';
  featureTitle.textContent = 'Trending story';
  leftCol.appendChild(featureTitle);

  if (rows[0]) {
    const cols = [...rows[0].children];
    // Image column
    if (cols[0]) {
      const imgWrap = document.createElement('div');
      imgWrap.className = 'trending-story-feature-img';
      const pic = cols[0].querySelector('picture');
      if (pic) {
        // Wrap image in a link if heading has one
        const headingLink = cols[1]?.querySelector('a');
        if (headingLink) {
          const a = document.createElement('a');
          a.href = headingLink.href;
          a.setAttribute('aria-label', headingLink.textContent.trim());
          a.appendChild(pic);
          imgWrap.appendChild(a);
        } else {
          imgWrap.appendChild(pic);
        }
      }
      leftCol.appendChild(imgWrap);
    }
    // Text column
    if (cols[1]) {
      const textWrap = document.createElement('div');
      textWrap.className = 'trending-story-feature-text';
      textWrap.innerHTML = cols[1].innerHTML;
      leftCol.appendChild(textWrap);
    }
  }

  // Right column: featured articles (remaining rows except last CTA row)
  const rightCol = document.createElement('div');
  rightCol.className = 'trending-story-articles';

  const articlesTitle = document.createElement('h2');
  articlesTitle.className = 'trending-story-section-title';
  articlesTitle.textContent = 'Featured articles';
  rightCol.appendChild(articlesTitle);

  const articlesList = document.createElement('div');
  articlesList.className = 'trending-story-articles-list';

  // Determine which rows are article rows vs CTA row
  const articleRows = rows.slice(1);
  let ctaRow = null;

  articleRows.forEach((row) => {
    const cols = [...row.children];
    const hasImage = cols[0]?.querySelector('picture');

    if (hasImage) {
      // Article row
      const article = document.createElement('div');
      article.className = 'trending-story-article';

      const articleImg = document.createElement('div');
      articleImg.className = 'trending-story-article-img';
      const pic = cols[0].querySelector('picture');
      if (pic) {
        const headingLink = cols[1]?.querySelector('a');
        if (headingLink) {
          const a = document.createElement('a');
          a.href = headingLink.href;
          a.setAttribute('aria-label', headingLink.textContent.trim());
          a.appendChild(pic);
          articleImg.appendChild(a);
        } else {
          articleImg.appendChild(pic);
        }
      }
      article.appendChild(articleImg);

      if (cols[1]) {
        const articleText = document.createElement('div');
        articleText.className = 'trending-story-article-text';
        articleText.innerHTML = cols[1].innerHTML;
        article.appendChild(articleText);
      }

      articlesList.appendChild(article);
    } else {
      // CTA row
      ctaRow = row;
    }
  });

  rightCol.appendChild(articlesList);

  // Add CTA if present
  if (ctaRow) {
    const ctaWrap = document.createElement('div');
    ctaWrap.className = 'trending-story-cta';
    ctaWrap.innerHTML = ctaRow.innerHTML;
    rightCol.appendChild(ctaWrap);
  }

  wrapper.appendChild(leftCol);
  wrapper.appendChild(rightCol);

  block.textContent = '';
  block.appendChild(wrapper);
}
