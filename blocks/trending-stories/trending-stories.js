export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length < 2) return;

  const featured = cols[0];
  const articles = cols[1];

  featured.classList.add('trending-stories-featured');
  articles.classList.add('trending-stories-articles');

  // In the articles column, group content into article cards
  // Children order: h2, [picture, h3-title, p-category]*, p-cta
  const children = [...articles.children];
  const heading = children.find((c) => c.tagName === 'H2');

  // Clear and rebuild
  articles.textContent = '';
  if (heading) articles.append(heading);

  const articleList = document.createElement('div');
  articleList.classList.add('trending-stories-article-list');

  let currentCard = null;

  for (const child of children) {
    if (child.tagName === 'H2') continue;

    // CTA: button-wrapper (EDS auto-decorated) or strong > a
    const isCta = child.classList.contains('button-wrapper')
      || child.querySelector(':scope > strong > a');
    if (isCta) {
      if (currentCard) {
        articleList.append(currentCard);
        currentCard = null;
      }
      articles.append(articleList);
      child.classList.add('trending-stories-cta');
      articles.append(child);
      continue;
    }

    // A picture starts a new card — check both direct PICTURE and wrapper containing picture
    const hasPicture = child.tagName === 'PICTURE' || child.querySelector('picture');
    if (hasPicture) {
      if (currentCard) articleList.append(currentCard);
      currentCard = document.createElement('div');
      currentCard.classList.add('trending-stories-article-card');
    }

    if (currentCard) {
      currentCard.append(child);
    }
  }

  if (currentCard) articleList.append(currentCard);
  // Ensure articleList is in DOM if no CTA was found
  if (!articleList.parentElement) {
    articles.append(articleList);
  }
}
