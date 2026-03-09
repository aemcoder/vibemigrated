export default async function decorate(block) {
  const rows = [...block.children];
  block.innerHTML = '';

  // Track visual row by accumulating flex basis percentages
  let currentRowBasis = 0;
  let visualRow = 1;

  const sizeMap = {
    wide: 66,
    narrow: 34,
    medium: 49,
    small: 23.5,
  };

  rows.forEach((row) => {
    const cells = [...row.children];
    const type = cells[0]?.textContent.trim().toLowerCase() || '';
    const size = cells[1]?.textContent.trim().toLowerCase() || '';

    if (type === 'divider') {
      const divider = document.createElement('div');
      divider.className = 'card card-divider';
      block.append(divider);
      visualRow += 1;
      currentRowBasis = 0;
      return;
    }

    // Check if this card starts a new visual row
    const basis = sizeMap[size] || 100;
    if (currentRowBasis + basis > 100) {
      visualRow += 1;
      currentRowBasis = 0;
    }
    currentRowBasis += basis;

    const card = document.createElement('div');
    card.className = `card card-${type} card-${size} card-row${visualRow}`;

    if (type === 'quote') {
      buildQuoteCard(card, cells);
    } else if (type === 'stats') {
      buildStatsCard(card, cells);
    } else if (type === 'image-link' || type === 'image-link-titled') {
      buildImageLinkCard(card, cells, type === 'image-link-titled');
    } else if (type === 'image-panel') {
      buildImagePanelCard(card, cells);
    }

    block.append(card);
  });
}

function buildQuoteCard(card, cells) {
  // cells: [type, size, image, quote-text, cite, cta]
  const imgCell = cells[2];
  const quoteCell = cells[3];
  const citeCell = cells[4];
  const ctaCell = cells[5];

  const picture = imgCell?.querySelector('picture');
  if (picture) {
    const imgWrap = document.createElement('div');
    imgWrap.className = 'card-image';
    imgWrap.append(picture);
    card.append(imgWrap);
  }

  const content = document.createElement('div');
  content.className = 'card-content';

  if (quoteCell) {
    const bq = document.createElement('blockquote');
    bq.textContent = quoteCell.textContent.trim();
    content.append(bq);
  }

  if (citeCell) {
    const cite = document.createElement('cite');
    cite.className = 'quote-cite';
    cite.textContent = citeCell.textContent.trim();
    content.append(cite);
  }

  if (ctaCell) {
    const link = ctaCell.querySelector('a');
    if (link) {
      link.className = 'card-cta';
      content.append(link);
    }
  }

  card.append(content);
}

function buildStatsCard(card, cells) {
  // cells: [type, size, top-label, number, bottom-label, cta]
  const topLabel = cells[2];
  const numberCell = cells[3];
  const bottomLabel = cells[4];
  const ctaCell = cells[5];

  if (topLabel) {
    const el = document.createElement('p');
    el.className = 'stat-label';
    el.textContent = topLabel.textContent.trim();
    card.append(el);
  }

  if (numberCell) {
    const el = document.createElement('p');
    el.className = 'stat-number';
    el.textContent = numberCell.textContent.trim();
    card.append(el);
  }

  if (bottomLabel) {
    const el = document.createElement('p');
    el.className = 'stat-desc';
    el.textContent = bottomLabel.textContent.trim();
    card.append(el);
  }

  if (ctaCell) {
    const link = ctaCell.querySelector('a');
    if (link) {
      link.className = 'card-cta';
      card.append(link);
    }
  }
}

function buildImageLinkCard(card, cells, hasTitledLink) {
  // cells: [type, size, image, cta-link, (optional: secondary cta)]
  const imgCell = cells[2];
  const ctaCell = cells[3];
  const secondaryCta = cells[4];

  const picture = imgCell?.querySelector('picture');
  if (picture) {
    const bgWrap = document.createElement('div');
    bgWrap.className = 'card-bg';
    bgWrap.append(picture);
    card.append(bgWrap);
  }

  const overlay = document.createElement('div');
  overlay.className = 'card-overlay';

  if (hasTitledLink && ctaCell) {
    const titleLink = ctaCell.querySelector('a');
    if (titleLink) {
      const title = document.createElement('p');
      title.className = 'card-title';
      title.textContent = titleLink.textContent.trim();
      overlay.append(title);
    }
  }

  const ctaSource = hasTitledLink && secondaryCta ? secondaryCta : ctaCell;
  if (ctaSource) {
    const link = ctaSource.querySelector('a');
    if (link) {
      link.className = 'card-cta';
      overlay.append(link);
    }
  }

  card.append(overlay);
}

function buildImagePanelCard(card, cells) {
  // cells: [type, size, image, heading, cta]
  const imgCell = cells[2];
  const headingCell = cells[3];
  const ctaCell = cells[4];

  const picture = imgCell?.querySelector('picture');
  if (picture) {
    const bgWrap = document.createElement('div');
    bgWrap.className = 'card-bg';
    bgWrap.append(picture);
    card.append(bgWrap);
  }

  const overlay = document.createElement('a');
  overlay.className = 'card-overlay';

  if (ctaCell) {
    const link = ctaCell.querySelector('a');
    if (link) {
      overlay.href = link.href;
    }
  }

  if (headingCell) {
    const h2 = headingCell.querySelector('h2');
    if (h2) {
      overlay.append(h2);
    } else {
      const h = document.createElement('h2');
      h.textContent = headingCell.textContent.trim();
      overlay.append(h);
    }
  }

  card.append(overlay);
}
