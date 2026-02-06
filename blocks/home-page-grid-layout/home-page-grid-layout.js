export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // Clear the block and set up the grid structure
  block.innerHTML = '';

  // Create grid layout container
  const gridContainer = document.createElement('div');
  gridContainer.className = 'grid-container';

  // Process each row as a card in the grid
  rows.forEach((row, index) => {
    const card = document.createElement('div');
    card.className = `grid-card grid-card--c${index}`;

    const cells = [...row.children];

    // Determine card type based on position and content
    if (index === 0) {
      // c0: Quote card (large left card)
      card.classList.add('grid-card--quote');
      decorateQuoteCard(card, cells);
    } else if (index === 2) {
      // c2: Stats card
      card.classList.add('grid-card--stats');
      decorateStatsCard(card, cells);
    } else if (index === 4) {
      // c4: Discovery Centre - special heading card
      card.classList.add('grid-card--image', 'grid-card--with-heading');
      decorateImageCard(card, cells);
    } else if (index === 5) {
      // c5: Sustainability panel - link panel
      card.classList.add('grid-card--link-panel');
      decorateLinkPanel(card, cells);
    } else if (index === 6) {
      // c6: Media Centre - heading card without CTA
      card.classList.add('grid-card--image', 'grid-card--with-heading');
      decorateImageCard(card, cells);
    } else {
      // c1, c3: Image cards with bottom CTA
      card.classList.add('grid-card--image');
      decorateImageCard(card, cells);
    }

    gridContainer.appendChild(card);
  });

  block.appendChild(gridContainer);
}

function decorateQuoteCard(card, cells) {
  // Create image container for left side
  const imgCell = cells.find((c) => c.querySelector('picture, img'));
  if (imgCell) {
    const imgContainer = document.createElement('div');
    imgContainer.className = 'card-image-side';
    const picture = imgCell.querySelector('picture');
    if (picture) {
      imgContainer.appendChild(picture.cloneNode(true));
    } else {
      const img = imgCell.querySelector('img');
      if (img) imgContainer.appendChild(img.cloneNode(true));
    }
    card.appendChild(imgContainer);
  }

  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'card-content';

  // Quote marks
  const quoteMarks = document.createElement('div');
  quoteMarks.className = 'card-quote-marks';
  quoteMarks.innerHTML = '<span></span><span></span>';
  contentWrapper.appendChild(quoteMarks);

  // Quote text
  const quoteCell = cells.find((c) => !c.querySelector('picture, img') && !c.querySelector('a') && c.textContent.trim().length > 50);
  if (quoteCell) {
    const blockquote = document.createElement('blockquote');
    blockquote.className = 'card-quote';

    const quoteP = document.createElement('p');
    quoteP.textContent = quoteCell.textContent.trim();
    blockquote.appendChild(quoteP);

    contentWrapper.appendChild(blockquote);
  }

  // Citation/author
  const citeCell = cells.find((c) => c.textContent.includes(',') && c.textContent.length < 200 && c !== quoteCell && !c.querySelector('a'));
  if (citeCell) {
    const cite = document.createElement('cite');
    cite.className = 'card-cite';
    cite.textContent = citeCell.textContent.trim();
    contentWrapper.appendChild(cite);
  }

  // CTA button
  const linkCell = cells.find((c) => c.querySelector('a'));
  if (linkCell) {
    const link = linkCell.querySelector('a');
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'card-cta-wrapper-quote';
    const cta = document.createElement('a');
    cta.href = link.href;
    cta.className = 'card-cta card-cta--primary';
    const span = document.createElement('span');
    span.textContent = link.textContent.trim();
    cta.appendChild(span);
    ctaWrapper.appendChild(cta);
    contentWrapper.appendChild(ctaWrapper);
  }

  card.appendChild(contentWrapper);
}

function decorateStatsCard(card, cells) {
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'card-content';

  // Find number cell
  const numberCell = cells.find(c => /^\d+$/.test(c.textContent.trim()));
  const titleCells = cells.filter(c => c !== numberCell && !c.querySelector('a'));
  const linkCell = cells.find(c => c.querySelector('a'));

  // Title top
  if (titleCells[0]) {
    const titleTop = document.createElement('p');
    titleTop.className = 'stat-title stat-title--top';
    titleTop.textContent = titleCells[0].textContent.trim();
    contentWrapper.appendChild(titleTop);
  }

  // Number
  if (numberCell) {
    const number = document.createElement('div');
    number.className = 'stat-number';
    number.innerHTML = `<span>${numberCell.textContent.trim()}</span>`;
    contentWrapper.appendChild(number);
  }

  // Title bottom
  if (titleCells[1]) {
    const titleBottom = document.createElement('p');
    titleBottom.className = 'stat-title stat-title--bottom';
    titleBottom.textContent = titleCells[1].textContent.trim();
    contentWrapper.appendChild(titleBottom);
  }

  // CTA
  if (linkCell) {
    const link = linkCell.querySelector('a');
    const cta = document.createElement('a');
    cta.href = link.href;
    cta.className = 'card-cta card-cta--secondary';
    cta.textContent = link.textContent.trim();
    contentWrapper.appendChild(cta);
  }

  card.appendChild(contentWrapper);
}

function decorateImageCard(card, cells) {
  // Image
  const imgCell = cells.find(c => c.querySelector('picture, img'));
  if (imgCell) {
    const imgWrapper = document.createElement('div');
    imgWrapper.className = 'card-image';
    const picture = imgCell.querySelector('picture') || imgCell.querySelector('img');
    if (picture) {
      imgWrapper.appendChild(picture.cloneNode(true));
    }
    card.appendChild(imgWrapper);
  }

  // Check for heading (h2, etc.) - indicates title card style
  const headingCell = cells.find(c => c.querySelector('h1, h2, h3, h4, h5, h6'));
  if (headingCell) {
    const heading = headingCell.querySelector('h1, h2, h3, h4, h5, h6');
    const title = document.createElement('div');
    title.className = 'card-title-overlay card-title-overlay--heading';
    const titleSpan = document.createElement('span');
    titleSpan.textContent = heading.textContent.trim();
    title.appendChild(titleSpan);
    card.appendChild(title);
  } else {
    // Title overlay (for text cells without heading)
    const titleCell = cells.find(c => !c.querySelector('picture, img') && !c.querySelector('a') && c.textContent.trim());
    if (titleCell) {
      const title = document.createElement('div');
      title.className = 'card-title-overlay';
      title.textContent = titleCell.textContent.trim();
      card.appendChild(title);
    }
  }

  // CTA
  const linkCell = cells.find(c => c.querySelector('a'));
  if (linkCell) {
    const link = linkCell.querySelector('a');
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'card-cta-wrapper';

    const cta = document.createElement('a');
    cta.href = link.href;
    cta.className = 'card-cta card-cta--tertiary';
    cta.textContent = link.textContent.trim();
    ctaWrapper.appendChild(cta);
    card.appendChild(ctaWrapper);
  }
}

function decorateContentCard(card, cells) {
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'card-content';

  // Title (if exists)
  const headingCell = cells.find((c) => c.querySelector('h1, h2, h3, h4, h5, h6'));
  if (headingCell) {
    const heading = headingCell.querySelector('h1, h2, h3, h4, h5, h6');
    const title = document.createElement('h2');
    title.className = 'card-title';
    title.textContent = heading.textContent.trim();
    contentWrapper.appendChild(title);
  }

  // CTA
  const linkCell = cells.find((c) => c.querySelector('a'));
  if (linkCell) {
    const link = linkCell.querySelector('a');
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'card-cta-wrapper';

    const cta = document.createElement('a');
    cta.href = link.href;
    cta.className = 'card-cta card-cta--tertiary';
    cta.textContent = link.textContent.trim();
    ctaWrapper.appendChild(cta);
    card.appendChild(ctaWrapper);
  }

  if (contentWrapper.children.length > 0) {
    card.appendChild(contentWrapper);
  }
}

function decorateLinkPanel(card, cells) {
  // Background image
  const imgCell = cells.find((c) => c.querySelector('picture, img'));
  if (imgCell) {
    const imgWrapper = document.createElement('div');
    imgWrapper.className = 'card-image';
    const picture = imgCell.querySelector('picture') || imgCell.querySelector('img');
    if (picture) {
      imgWrapper.appendChild(picture.cloneNode(true));
    }
    card.appendChild(imgWrapper);
  }

  // Title overlay
  const headingCell = cells.find((c) => c.querySelector('h1, h2, h3, h4, h5, h6'));
  if (headingCell) {
    const heading = headingCell.querySelector('h1, h2, h3, h4, h5, h6');
    const titleOverlay = document.createElement('div');
    titleOverlay.className = 'card-title-overlay card-title-overlay--panel';
    const titleSpan = document.createElement('span');
    titleSpan.textContent = heading.textContent.trim();
    titleOverlay.appendChild(titleSpan);
    card.appendChild(titleOverlay);
  }

  // CTA at bottom
  const linkCell = cells.find((c) => c.querySelector('a') && !c.querySelector('h1, h2, h3, h4, h5, h6'));
  if (linkCell) {
    const link = linkCell.querySelector('a');
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'card-cta-wrapper';
    const cta = document.createElement('a');
    cta.href = link.href;
    cta.className = 'card-cta card-cta--tertiary';
    cta.textContent = link.textContent.trim();
    ctaWrapper.appendChild(cta);
    card.appendChild(ctaWrapper);
  }
}
