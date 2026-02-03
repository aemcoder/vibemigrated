export default function decorate(block) {
  const rows = [...block.children];

  // Define the grid layout pattern based on AstraZeneca's design
  // Row 1: Quote (3 cols) + Content Item (1 col)
  // Row 2: Stats (1 col) + Content Item (2 cols) + Content Item (1 col)
  // Row 3: Banner (3 cols) + Content Item (1 col)
  const layoutPattern = [
    { index: 0, type: 'quote', columns: 3 },
    { index: 1, type: 'content-item', columns: 1 },
    { index: 2, type: 'stats', columns: 1 },
    { index: 3, type: 'content-item', columns: 2 },
    { index: 4, type: 'content-item', columns: 1 },
    { index: 5, type: 'banner', columns: 3 },
    { index: 6, type: 'content-item', columns: 1 },
  ];

  rows.forEach((row, index) => {
    const pattern = layoutPattern[index] || { type: 'content-item', columns: 1 };
    const itemType = pattern.type;

    row.classList.add('grid-item', `grid-item-${index + 1}`, `grid-item-${itemType}`);

    // Process based on type
    if (itemType === 'quote') {
      decorateQuote(row);
    } else if (itemType === 'stats') {
      decorateStats(row);
    } else if (itemType === 'banner') {
      decorateBanner(row);
    } else {
      decorateContentItem(row);
    }
  });
}

function decorateQuote(row) {
  const cells = [...row.children];

  cells.forEach((cell, i) => {
    const hasPicture = cell.querySelector('picture');
    const hasBlockquote = cell.querySelector('blockquote');
    const hasQuoteText = cell.textContent.length > 50;

    if (hasPicture && !hasBlockquote) {
      cell.classList.add('quote-image');
    } else if (hasBlockquote || hasQuoteText) {
      cell.classList.add('quote-content');

      // Find citation paragraph
      const paragraphs = cell.querySelectorAll('p');
      paragraphs.forEach(p => {
        const text = p.textContent.toLowerCase();
        if (text.includes('officer') || text.includes('director') || text.includes('ceo') || p.classList.contains('quote-cite')) {
          p.classList.add('quote-cite');
        }
      });
    }
  });

  // Find and wrap CTA link
  const link = row.querySelector('a.button-primary, a[href*="announcement"], a[href*="result"]');
  if (link) {
    link.classList.add('button', 'button-primary');
  }
}

function decorateStats(row) {
  const cell = row.children[0];
  if (!cell) return;

  // Find all text content
  const allText = cell.innerHTML;

  // Look for large numbers
  const numberRegex = /(\d{2,})/;
  const match = allText.match(numberRegex);

  if (match) {
    // Find the span or create one
    const spans = cell.querySelectorAll('span');
    let foundNumber = false;

    spans.forEach(span => {
      if (/^\d+$/.test(span.textContent.trim())) {
        span.classList.add('stats-number');
        foundNumber = true;
      }
    });

    if (!foundNumber) {
      // Look for text nodes with numbers
      const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (/^\s*\d+\s*$/.test(node.textContent)) {
          const span = document.createElement('span');
          span.classList.add('stats-number');
          span.textContent = node.textContent.trim();
          node.parentNode.replaceChild(span, node);
          break;
        }
      }
    }
  }

  // Mark title paragraphs
  const paragraphs = cell.querySelectorAll('p');
  let foundNumber = false;
  paragraphs.forEach((p) => {
    if (p.querySelector('.stats-number')) {
      foundNumber = true;
    } else if (!foundNumber) {
      p.classList.add('stats-title-top');
    } else if (!p.querySelector('a')) {
      p.classList.add('stats-title-bottom');
    }
  });

  // Find and style CTA
  const link = cell.querySelector('a');
  if (link) {
    link.classList.add('button', 'button-secondary');
  }
}

function decorateBanner(row) {
  const cells = [...row.children];

  cells.forEach(cell => {
    const picture = cell.querySelector('picture');
    if (picture) {
      cell.classList.add('banner-image');
    }

    const heading = cell.querySelector('h2, h3');
    if (heading) {
      cell.classList.add('banner-content');
    }

    const link = cell.querySelector('a');
    if (link && !link.textContent.trim()) {
      link.classList.add('banner-link');
    }
  });
}

function decorateContentItem(row) {
  const cells = [...row.children];

  cells.forEach(cell => {
    const picture = cell.querySelector('picture');
    if (picture) {
      cell.classList.add('content-item-image');

      // Check for title overlay
      const title = cell.querySelector('strong, p strong, a');
      if (title && !cell.querySelector('a.button-tertiary')) {
        const wrapper = document.createElement('div');
        wrapper.classList.add('content-item-title-wrapper');
        if (title.tagName === 'A') {
          title.classList.add('content-item-title');
        } else {
          title.classList.add('content-item-title');
        }
      }
    }

    // Style CTA links
    const links = cell.querySelectorAll('a');
    links.forEach(link => {
      if (link.textContent.trim().length > 10) {
        cell.classList.add('content-item-cta');
        link.classList.add('button', 'button-tertiary');
      }
    });
  });
}
