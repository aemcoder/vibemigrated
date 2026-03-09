import { createOptimizedPicture } from '../../scripts/aem.js';

function decorateFeaturedCards(block) {
  const ul = document.createElement('ul');
  const rows = [...block.children];

  rows.forEach((row, index) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);

    // Classify each div as image or body
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'cards-card-image';
      } else if (div.children.length === 0) {
        // Empty div (e.g., placeholder in CTA row)
        div.remove();
      } else {
        div.className = 'cards-card-body';
      }
    });

    const body = li.querySelector('.cards-card-body');
    const image = li.querySelector('.cards-card-image');

    if (index === 0) {
      // First row: featured card (large)
      li.className = 'cards-featured';
      if (body) {
        // Process body content: label, heading, category
        const children = [...body.children];
        children.forEach((el) => {
          if (el.querySelector('strong') && !el.querySelector('a')) {
            // Label (e.g., "Trending story")
            el.className = 'cards-label';
          } else if (el.querySelector('a') && el.textContent.trim().length > 40) {
            // Heading link (longer text)
            el.className = 'cards-heading';
          } else if (el.querySelector('a')) {
            // Category link (shorter text)
            el.className = 'cards-category';
          }
        });
      }
    } else if (!image && body) {
      // CTA row (no image)
      li.className = 'cards-cta';
      const link = body.querySelector('a');
      if (link) {
        link.className = 'cards-cta-link';
        // Reset any EDS button decoration
        const container = link.closest('.button-container');
        if (container) {
          container.replaceWith(link);
        }
      }
    } else {
      // Trending story cards
      li.className = 'cards-trending';
      if (body) {
        const children = [...body.children];
        children.forEach((el) => {
          if (el.querySelector('strong') && !el.querySelector('a')) {
            // Section label (e.g., "Featured articles") — only on first trending card
            el.className = 'cards-label';
          } else if (el.querySelector('a') && el.textContent.trim().length > 30) {
            // Heading link
            el.className = 'cards-heading';
          } else if (el.querySelector('a')) {
            // Category link
            el.className = 'cards-category';
          }
        });
      }
    }

    ul.append(li);
  });

  // Optimize images
  ul.querySelectorAll('picture > img').forEach((img) => {
    const pic = img.closest('picture');
    pic.replaceWith(
      createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]),
    );
  });

  block.textContent = '';
  block.classList.add('featured');
  block.append(ul);
}

function decorateDefaultCards(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'cards-card-image';
      } else {
        div.className = 'cards-card-body';
      }
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const pic = img.closest('picture');
    pic.replaceWith(
      createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]),
    );
  });
  block.replaceChildren(ul);
}

export default function decorate(block) {
  // Detect featured layout: check if first row has a label like "Trending story"
  const firstRow = block.children[0];
  const hasLabel = firstRow && firstRow.querySelector('strong');
  const hasMultipleRows = block.children.length > 2;

  if (hasLabel && hasMultipleRows) {
    decorateFeaturedCards(block);
  } else {
    decorateDefaultCards(block);
  }
}
