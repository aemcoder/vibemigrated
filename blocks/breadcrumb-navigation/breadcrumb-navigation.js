export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('breadcrumb-navigation-image');
    cols[1].classList.add('breadcrumb-navigation-content');
  }

  // Decorate breadcrumb links (first paragraph with links)
  const firstP = cols[1]?.querySelector('p');
  if (firstP) {
    const links = firstP.querySelectorAll('a');
    if (links.length >= 1) {
      firstP.classList.add('breadcrumb-navigation-breadcrumb');
      // Add chevron separators between links
      const items = [...links];
      items.forEach((link, i) => {
        link.classList.add('breadcrumb-link');
        if (i === items.length - 1) {
          link.classList.add('breadcrumb-current');
        }
        if (i < items.length - 1) {
          const separator = document.createElement('span');
          separator.classList.add('breadcrumb-separator');
          separator.setAttribute('aria-hidden', 'true');
          separator.innerHTML = '<svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="2"></path></svg>';
          link.after(separator);
        }
      });
    }
  }

  // Decorate metadata paragraphs
  const paragraphs = cols[1]?.querySelectorAll('p');
  if (paragraphs && paragraphs.length >= 3) {
    paragraphs[1].classList.add('breadcrumb-navigation-author');
    paragraphs[2].classList.add('breadcrumb-navigation-meta');
  }
}
