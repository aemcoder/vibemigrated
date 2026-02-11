/**
 * Grid Layout Block
 * Migrated from AstraZeneca homepage
 * Source: https://www.astrazeneca.com/
 * Selector: #main > div > div.homePageGridLayout4.homePageGridLayout.section > section
 *
 * Content structure (each row):
 * Column 1: Card type (quote|image-overlay|stats|content-overlay|feature)
 * Remaining columns: Type-specific content
 *
 * Type-specific columns:
 * - quote: Image | Quote text | Author | CTA text | CTA link
 * - image-overlay: Image | Title | Subtitle | CTA text | CTA link
 * - stats: Label top | Number | Label bottom | CTA text | CTA link
 * - content-overlay: Image | Title | CTA text | CTA link
 * - feature: Image | Title | Link
 */

function createQuoteCard(row) {
  const cols = row.querySelectorAll(':scope > div');
  const card = document.createElement('div');
  card.className = 'gl-card gl-card-quote';

  // Image column
  const imageDiv = document.createElement('div');
  imageDiv.className = 'gl-card-image';
  const picture = cols[0]?.querySelector('picture');
  if (picture) {
    imageDiv.appendChild(picture.cloneNode(true));
  }
  card.appendChild(imageDiv);

  // Content column
  const contentDiv = document.createElement('div');
  contentDiv.className = 'gl-card-content';

  // Quote icon
  const quoteIcon = document.createElement('div');
  quoteIcon.className = 'gl-quote-icon';
  quoteIcon.textContent = '\u201C\u201C';
  contentDiv.appendChild(quoteIcon);

  // Quote text
  const quoteText = cols[1]?.textContent?.trim() || '';
  const blockquote = document.createElement('blockquote');
  blockquote.textContent = quoteText;
  contentDiv.appendChild(blockquote);

  // Author
  const authorText = cols[2]?.textContent?.trim() || '';
  if (authorText) {
    const cite = document.createElement('cite');
    cite.textContent = authorText;
    contentDiv.appendChild(cite);
  }

  // CTA
  const ctaText = cols[3]?.textContent?.trim() || '';
  const ctaLink = cols[4]?.querySelector('a')?.href || cols[4]?.textContent?.trim() || '#';
  if (ctaText) {
    const btn = document.createElement('a');
    btn.className = 'gl-btn gl-btn-primary';
    btn.href = ctaLink;
    btn.textContent = ctaText;
    contentDiv.appendChild(btn);
  }

  card.appendChild(contentDiv);
  return card;
}

function createImageOverlayCard(row) {
  const cols = row.querySelectorAll(':scope > div');
  const card = document.createElement('div');
  card.className = 'gl-card gl-card-image-overlay';

  // Image
  const imageDiv = document.createElement('div');
  imageDiv.className = 'gl-card-image';
  const picture = cols[0]?.querySelector('picture');
  if (picture) {
    imageDiv.appendChild(picture.cloneNode(true));
  }
  card.appendChild(imageDiv);

  // Content
  const contentDiv = document.createElement('div');
  contentDiv.className = 'gl-card-content';

  // Title
  const title = cols[1]?.textContent?.trim() || '';
  if (title) {
    const h3 = document.createElement('h3');
    h3.textContent = title;
    contentDiv.appendChild(h3);
  }

  // Subtitle
  const subtitle = cols[2]?.textContent?.trim() || '';
  if (subtitle) {
    const p = document.createElement('p');
    p.textContent = subtitle;
    contentDiv.appendChild(p);
  }

  // Spacer
  const spacer = document.createElement('div');
  spacer.style.flexGrow = '1';
  contentDiv.appendChild(spacer);

  // CTA - check for link in cols[3] or cols[4]
  const ctaLink3 = cols[3]?.querySelector('a');
  const ctaLink4 = cols[4]?.querySelector('a');

  let ctaText = '';
  let ctaHref = '#';

  if (ctaLink3) {
    ctaText = ctaLink3.textContent?.trim();
    ctaHref = ctaLink3.href;
  } else if (ctaLink4) {
    ctaText = cols[3]?.textContent?.trim() || ctaLink4.textContent?.trim();
    ctaHref = ctaLink4.href;
  }

  if (ctaText && ctaText !== 'link') {
    const link = document.createElement('a');
    link.className = 'gl-link-text';
    link.href = ctaHref;
    link.textContent = ctaText;
    contentDiv.appendChild(link);
  }

  card.appendChild(contentDiv);
  return card;
}

function createStatsCard(row) {
  const cols = row.querySelectorAll(':scope > div');
  const card = document.createElement('div');
  card.className = 'gl-card gl-card-stats';

  // Label top
  const labelTop = cols[0]?.textContent?.trim() || '';
  if (labelTop) {
    const p = document.createElement('p');
    p.className = 'gl-stat-label';
    p.textContent = labelTop;
    card.appendChild(p);
  }

  // Number
  const number = cols[1]?.textContent?.trim() || '';
  if (number) {
    const numDiv = document.createElement('div');
    numDiv.className = 'gl-stat-number';
    numDiv.textContent = number;
    card.appendChild(numDiv);
  }

  // Label bottom
  const labelBottom = cols[2]?.textContent?.trim() || '';
  if (labelBottom) {
    const p = document.createElement('p');
    p.className = 'gl-stat-description';
    p.textContent = labelBottom;
    card.appendChild(p);
  }

  // CTA
  const ctaText = cols[3]?.textContent?.trim() || '';
  const ctaLink = cols[4]?.querySelector('a')?.href || cols[4]?.textContent?.trim() || '#';
  if (ctaText) {
    const btn = document.createElement('a');
    btn.className = 'gl-btn gl-btn-secondary';
    btn.href = ctaLink;
    btn.textContent = ctaText;
    card.appendChild(btn);
  }

  return card;
}

function createContentOverlayCard(row) {
  const cols = row.querySelectorAll(':scope > div');
  const card = document.createElement('div');
  card.className = 'gl-card gl-card-content-overlay';

  // Image
  const imageDiv = document.createElement('div');
  imageDiv.className = 'gl-card-image';
  const picture = cols[0]?.querySelector('picture');
  if (picture) {
    imageDiv.appendChild(picture.cloneNode(true));
  }
  card.appendChild(imageDiv);

  // Content
  const contentDiv = document.createElement('div');
  contentDiv.className = 'gl-card-content';

  // Title - can be from cols[1] text or link text
  const titleLink = cols[1]?.querySelector('a');
  const title = titleLink?.textContent?.trim() || cols[1]?.textContent?.trim() || '';
  const titleHref = titleLink?.href || '';

  if (title) {
    const h3 = document.createElement('h3');
    if (titleHref) {
      const a = document.createElement('a');
      a.href = titleHref;
      a.textContent = title;
      a.style.color = 'inherit';
      a.style.textDecoration = 'none';
      h3.appendChild(a);
    } else {
      h3.textContent = title;
    }
    contentDiv.appendChild(h3);
  }

  // CTA - check cols[2] for text and cols[3] for link
  const ctaCol2Link = cols[2]?.querySelector('a');
  const ctaCol3Link = cols[3]?.querySelector('a');
  let ctaText = '';
  let ctaLink = '#';

  if (ctaCol2Link) {
    ctaText = ctaCol2Link.textContent?.trim();
    ctaLink = ctaCol2Link.href;
  } else if (cols[2]?.textContent?.trim() && cols[2]?.textContent?.trim() !== 'link') {
    ctaText = cols[2].textContent.trim();
    ctaLink = ctaCol3Link?.href || cols[3]?.textContent?.trim() || '#';
  }

  if (ctaText && ctaText !== 'link') {
    const btn = document.createElement('a');
    btn.className = 'gl-btn gl-btn-tertiary';
    btn.href = ctaLink;
    btn.textContent = ctaText;
    contentDiv.appendChild(btn);
  }

  card.appendChild(contentDiv);
  return card;
}

function createFeatureCard(row) {
  const cols = row.querySelectorAll(':scope > div');
  const card = document.createElement('div');
  card.className = 'gl-card gl-card-feature';

  // Image
  const imageDiv = document.createElement('div');
  imageDiv.className = 'gl-card-image';
  const picture = cols[0]?.querySelector('picture');
  if (picture) {
    imageDiv.appendChild(picture.cloneNode(true));
  }
  card.appendChild(imageDiv);

  // Content
  const contentDiv = document.createElement('div');
  contentDiv.className = 'gl-card-content';

  // Title with link
  const title = cols[1]?.textContent?.trim() || '';
  const link = cols[2]?.querySelector('a')?.href || cols[2]?.textContent?.trim() || '#';

  const a = document.createElement('a');
  a.href = link;
  a.style.textDecoration = 'none';

  const h2 = document.createElement('h2');
  h2.textContent = title;
  a.appendChild(h2);
  contentDiv.appendChild(a);

  card.appendChild(contentDiv);
  return card;
}

export default function decorate(block) {
  const rows = [...block.querySelectorAll(':scope > div')];

  // Clear block content
  block.innerHTML = '';

  rows.forEach((row) => {
    const cols = row.querySelectorAll(':scope > div');
    const type = cols[0]?.textContent?.trim().toLowerCase() || '';

    // Remove the type column before processing
    const cardRow = row.cloneNode(true);
    const typeCol = cardRow.querySelector(':scope > div');
    if (typeCol) typeCol.remove();

    let card;
    switch (type) {
      case 'quote':
        card = createQuoteCard(cardRow);
        break;
      case 'image-overlay':
        card = createImageOverlayCard(cardRow);
        break;
      case 'stats':
        card = createStatsCard(cardRow);
        break;
      case 'content-overlay':
        card = createContentOverlayCard(cardRow);
        break;
      case 'feature':
        card = createFeatureCard(cardRow);
        break;
      default:
        // Default to content overlay if no type specified
        card = createContentOverlayCard(row);
    }

    const wrapper = document.createElement('div');
    wrapper.appendChild(card);
    block.appendChild(wrapper);
  });
}
