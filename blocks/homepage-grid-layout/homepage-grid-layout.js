/**
 * Homepage Grid Layout Block
 * A flexible grid layout for homepage content featuring quotes, stats, images and CTAs
 */
export default function decorate(block) {
  // Get all rows/items in the block
  const rows = [...block.children];

  rows.forEach((row, index) => {
    const cells = [...row.children];
    const hasBlockquote = row.querySelector('blockquote');
    const hasStatNumber = row.querySelector('span')?.textContent.match(/^\d+$/);
    const hasDivider = row.classList.contains('divider') || row.querySelector('hr');
    const pictures = row.querySelectorAll('picture');
    const hasH2 = row.querySelector('h2');
    const hasH3 = row.querySelector('h3');
    const hasH4 = row.querySelector('h4');

    // Classify row type
    if (hasBlockquote) {
      row.classList.add('homepage-grid-layout-quote');
      decorateQuotePanel(row, cells);
    } else if (hasStatNumber) {
      row.classList.add('homepage-grid-layout-stat');
      decorateStatBlock(row, cells);
    } else if (hasDivider) {
      row.classList.add('homepage-grid-layout-divider');
    } else if (pictures.length > 0 && hasH2) {
      row.classList.add('homepage-grid-layout-image-panel');
      decorateImagePanel(row, cells);
    } else if (pictures.length > 0) {
      row.classList.add('homepage-grid-layout-content-item');
      decorateContentItem(row, cells);
    } else if (hasH3) {
      row.classList.add('homepage-grid-layout-text-action');
      decorateTextAction(row, cells);
    } else {
      row.classList.add('homepage-grid-layout-text-action');
      decorateTextAction(row, cells);
    }
  });
}

function decorateQuotePanel(row, cells) {
  // Background image is in first cell
  if (cells[0]) {
    const picture = cells[0].querySelector('picture');
    if (picture) {
      cells[0].classList.add('quote-bg');
      const img = picture.querySelector('img');
      if (img) {
        // Set as background image with gradient overlay
        row.style.backgroundImage = `linear-gradient(to right, rgba(13, 34, 64, 0.85) 0%, rgba(13, 34, 64, 0.7) 40%, rgba(13, 34, 64, 0.3) 100%), url(${img.src})`;
        row.style.backgroundSize = 'cover';
        row.style.backgroundPosition = 'right center';
      }
    }
  }

  // Content cell
  if (cells[1]) {
    cells[1].classList.add('quote-content');
  }

  // Style blockquote and add quote marks
  const blockquote = row.querySelector('blockquote');
  if (blockquote) {
    blockquote.classList.add('quote-text');
    // Add gold quote mark before the blockquote
    const quoteMark = document.createElement('span');
    quoteMark.className = 'quote-mark';
    quoteMark.textContent = '\u201C\u201C';
    blockquote.insertBefore(quoteMark, blockquote.firstChild);
  }

  // Style CTA links
  const links = row.querySelectorAll('a');
  links.forEach((link) => {
    if (!link.closest('blockquote') && !link.closest('cite')) {
      link.classList.add('button', 'primary');
    }
  });
}

function decorateStatBlock(row, cells) {
  cells.forEach((cell) => {
    cell.classList.add('stat-content');

    // Find and style the big number
    const spans = cell.querySelectorAll('span');
    spans.forEach((span) => {
      if (/^\d+$/.test(span.textContent.trim())) {
        span.classList.add('stat-number');
      }
    });

    // Style CTA
    const cta = cell.querySelector('a');
    if (cta) {
      cta.classList.add('button', 'secondary');
    }
  });
}

function decorateImagePanel(row, cells) {
  // Image cell
  if (cells[0]) {
    const picture = cells[0].querySelector('picture');
    if (picture) {
      cells[0].classList.add('panel-image');
    }
  }

  // Content cell with title
  if (cells[1]) {
    cells[1].classList.add('panel-content');

    const title = cells[1].querySelector('h2');
    if (title) {
      title.classList.add('panel-title');
    }
  }
}

function decorateContentItem(row, cells) {
  cells.forEach((cell) => {
    const picture = cell.querySelector('picture');
    const title = cell.querySelector('h4, h3');
    const link = cell.querySelector('a');

    if (picture) {
      cell.classList.add('item-image');
    }

    if (title && !picture) {
      cell.classList.add('item-cta-wrapper');
    }

    if (link && !title && !picture) {
      link.classList.add('button', 'tertiary');
      cell.classList.add('item-cta-wrapper');
    }
  });
}

function decorateTextAction(row, cells) {
  cells.forEach((cell) => {
    cell.classList.add('action-content');

    const title = cell.querySelector('h3');
    if (title) {
      title.classList.add('action-title');
    }

    const link = cell.querySelector('a');
    if (link) {
      link.classList.add('button', 'secondary');
    }
  });
}
