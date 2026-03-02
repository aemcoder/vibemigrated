export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const [feature, sidebar] = [...row.children];
  if (feature) feature.classList.add('trending-story-feature');
  if (!sidebar) return;
  sidebar.classList.add('trending-story-sidebar');

  // Collect all children from sidebar for reorganization
  const children = [...sidebar.children];
  sidebar.textContent = '';

  let heading = null;
  const articles = [];
  let currentArticle = null;
  let cta = null;

  for (const child of children) {
    if (child.tagName.match(/^H[1-6]$/)) {
      heading = child;
    } else if (child.tagName === 'PICTURE') {
      // Each picture starts a new article card
      currentArticle = { image: child, texts: [] };
      articles.push(currentArticle);
    } else if (child.querySelector('strong a') || child.querySelector('a strong')) {
      // CTA button pattern
      cta = child;
    } else if (currentArticle) {
      currentArticle.texts.push(child);
    }
  }

  // Rebuild sidebar with structured content
  if (heading) sidebar.append(heading);

  const articleList = document.createElement('div');
  articleList.classList.add('trending-story-articles');

  articles.forEach((article) => {
    const card = document.createElement('div');
    card.classList.add('trending-story-article');

    const imgWrap = document.createElement('div');
    imgWrap.classList.add('trending-story-article-image');
    imgWrap.append(article.image);
    card.append(imgWrap);

    const textWrap = document.createElement('div');
    textWrap.classList.add('trending-story-article-text');
    article.texts.forEach((t) => textWrap.append(t));
    card.append(textWrap);

    articleList.append(card);
  });

  sidebar.append(articleList);

  if (cta) {
    cta.classList.add('trending-story-cta');
    sidebar.append(cta);
  }

  // Style category links (em > a pattern) in both columns
  block.querySelectorAll('em').forEach((em) => {
    const link = em.querySelector('a');
    if (link) {
      link.classList.add('trending-story-category');
      em.replaceWith(link);
    }
  });
}
