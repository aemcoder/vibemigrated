export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];
  if (columns.length < 2) return;

  const featureCol = columns[0];
  const articlesCol = columns[1];

  featureCol.classList.add('trending-stories-feature');
  articlesCol.classList.add('trending-stories-articles');

  // Feature column: wrap picture in a link matching the title
  const featurePicture = featureCol.querySelector('picture');
  const featureTitleLink = featureCol.querySelector('p a');
  if (featurePicture && featureTitleLink) {
    const link = document.createElement('a');
    link.href = featureTitleLink.href;
    link.setAttribute('aria-label', featureTitleLink.textContent.trim());
    link.classList.add('trending-stories-feature-img-link');
    const parent = featurePicture.parentElement;
    if (parent.tagName === 'P') {
      parent.before(link);
      link.appendChild(featurePicture);
      parent.remove();
    } else {
      featurePicture.before(link);
      link.appendChild(featurePicture);
    }
  }

  // Mark the category paragraphs (those without links and not button-wrappers)
  featureCol.querySelectorAll('p').forEach((p) => {
    if (!p.querySelector('a') && !p.classList.contains('button-wrapper')) {
      p.classList.add('trending-stories-category');
    }
  });

  // Articles column: build article cards from picture+title+category groups
  // Collect all direct children as a flat list
  const kids = [...articlesCol.children];
  const articleCards = [];
  let idx = 0;

  while (idx < kids.length) {
    const el = kids[idx];

    // Check if this element contains a picture
    let pic = null;
    if (el.tagName === 'PICTURE') {
      pic = el;
    } else if (el.querySelector && el.querySelector('picture')) {
      pic = el.querySelector('picture');
    }

    if (pic) {
      // Found an image - gather the next 1-2 siblings as title + category
      const card = document.createElement('div');
      card.classList.add('trending-stories-article');

      const imgDiv = document.createElement('div');
      imgDiv.classList.add('trending-stories-article-img');

      const textDiv = document.createElement('div');
      textDiv.classList.add('trending-stories-article-text');

      // Move picture into img div
      imgDiv.appendChild(pic.cloneNode(true));

      // Get title (next P with an <a>)
      const titleEl = kids[idx + 1];
      if (titleEl && titleEl.tagName === 'P' && titleEl.querySelector('a')) {
        // Wrap image in a matching link
        const titleA = titleEl.querySelector('a');
        const imgLink = document.createElement('a');
        imgLink.href = titleA.href;
        imgLink.setAttribute('aria-label', titleA.textContent.trim());
        imgDiv.innerHTML = '';
        imgLink.appendChild(pic.cloneNode(true));
        imgDiv.appendChild(imgLink);

        textDiv.appendChild(titleEl.cloneNode(true));

        // Get category (next P without an <a> and not button-wrapper)
        const catEl = kids[idx + 2];
        if (catEl && catEl.tagName === 'P' && !catEl.querySelector('a') && !catEl.classList.contains('button-wrapper')) {
          const catClone = catEl.cloneNode(true);
          catClone.classList.add('trending-stories-category');
          textDiv.appendChild(catClone);
          // Remove originals
          el.remove();
          titleEl.remove();
          catEl.remove();
          idx += 3;
        } else {
          el.remove();
          titleEl.remove();
          idx += 2;
        }
      } else {
        imgDiv.innerHTML = '';
        imgDiv.appendChild(pic.cloneNode(true));
        el.remove();
        idx += 1;
      }

      card.appendChild(imgDiv);
      card.appendChild(textDiv);
      articleCards.push(card);
    } else {
      idx += 1;
    }
  }

  // Insert article cards after the h2
  const heading = articlesCol.querySelector('h2');
  let insertRef = heading ? heading.nextSibling : articlesCol.firstChild;

  articleCards.forEach((card) => {
    if (insertRef) {
      articlesCol.insertBefore(card, insertRef);
    } else {
      articlesCol.appendChild(card);
    }
  });
}
