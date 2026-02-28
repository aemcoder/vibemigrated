export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 2) return;

    const imageCol = cols[0];
    const contentCol = cols[1];

    // Mark columns
    imageCol.classList.add('featured-links-image');
    contentCol.classList.add('featured-links-content');

    // Find image and wrap properly
    const img = imageCol.querySelector('img');
    if (img) {
      img.loading = 'eager';
    }

    // Build breadcrumb from initial links
    const links = [];
    const paragraphs = [...contentCol.children];
    const breadcrumbItems = [];

    for (const p of paragraphs) {
      const link = p.querySelector('a');
      if (link && !p.querySelector('h1, h2, h3, h4, h5, h6')) {
        breadcrumbItems.push(p);
      } else {
        break;
      }
    }

    if (breadcrumbItems.length > 0) {
      const breadcrumb = document.createElement('nav');
      breadcrumb.classList.add('featured-links-breadcrumb');
      breadcrumb.setAttribute('aria-label', 'Breadcrumb');

      breadcrumbItems.forEach((item, index) => {
        const link = item.querySelector('a');
        if (link) {
          breadcrumb.append(link);
          if (index < breadcrumbItems.length - 1) {
            const separator = document.createElement('span');
            separator.classList.add('breadcrumb-separator');
            separator.textContent = '›';
            separator.setAttribute('aria-hidden', 'true');
            breadcrumb.append(separator);
          }
        }
        item.remove();
      });

      contentCol.prepend(breadcrumb);
    }

    // Find and wrap meta info (paragraphs after heading)
    const heading = contentCol.querySelector('h2');
    if (heading) {
      const metaItems = [];
      let sibling = heading.nextElementSibling;
      while (sibling) {
        if (sibling.tagName === 'P') {
          metaItems.push(sibling);
        }
        sibling = sibling.nextElementSibling;
      }

      if (metaItems.length > 0) {
        const metaWrapper = document.createElement('div');
        metaWrapper.classList.add('featured-links-meta');
        metaItems.forEach((item) => metaWrapper.append(item));
        heading.after(metaWrapper);
      }
    }
  });
}
