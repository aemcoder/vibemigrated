export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    const card = row.querySelector(':scope > div');
    if (!card) return;

    row.classList.add('pricing-card');

    // Find the eyebrow (h3), title (h2), and structure the card
    const h3 = card.querySelector('h3');
    const h2 = card.querySelector('h2');

    // Build card header
    if (h3) {
      h3.classList.add('card-eyebrow');
    }
    if (h2) {
      h2.classList.add('card-title');
    }

    // Find paragraphs — first p after h2 is the price, second is description
    const allElements = [...card.children];
    let priceFound = false;

    allElements.forEach((el) => {
      if (el.tagName === 'P' && !el.querySelector('a, button') && !el.classList.contains('button-wrapper')) {
        if (!priceFound && el.textContent.match(/^\$\d|^Custom$/)) {
          el.classList.add('card-price');
          priceFound = true;

          // Split price and context if there's a <span>
          const span = el.querySelector('span');
          if (span) {
            span.classList.add('price-context');
          }
        } else if (!el.querySelector('em, strong') || el.textContent.length > 10) {
          el.classList.add('card-description');
        }
      }

      // Style the features section
      if (el.tagName === 'H4') {
        el.classList.add('features-title');
      }

      if (el.tagName === 'UL') {
        el.classList.add('features-list');
      }

      // Style CTA buttons
      if (el.classList.contains('button-wrapper') || (el.tagName === 'P' && el.querySelector('a.button, button.button'))) {
        el.classList.add('card-cta');
      }
    });

    // Check for "Most popular" / highlighted card
    if (h3 && h3.textContent.toLowerCase().includes('most popular')) {
      row.classList.add('highlighted');
    }
  });
}
