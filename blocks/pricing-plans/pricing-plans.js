export default function decorate(block) {
  // Get all the pricing card rows (each direct child div is a row with one column = one card)
  const rows = [...block.children];

  // Create a cards wrapper
  const cardsWrapper = document.createElement('div');
  cardsWrapper.className = 'pricing-plans-cards';

  rows.forEach((row) => {
    const card = document.createElement('div');
    card.className = 'pricing-plan-card';

    // Get the content cell (first child div of the row)
    const cell = row.querySelector(':scope > div');
    if (!cell) return;

    // Process each element inside the cell
    const children = [...cell.children];
    children.forEach((el) => {
      // Style eyebrow paragraphs
      if (el.classList.contains('pricing-eyebrow') || (el.tagName === 'P' && el.textContent.match(/^(For basic use|For professionals|Most popular|For multiple teams)$/i))) {
        el.classList.add('pricing-plan-eyebrow');
      }

      // Style price divs
      if (el.classList.contains('pricing-price')) {
        el.classList.add('pricing-plan-price');
        // Process price context spans
        const contextSpan = el.querySelector('.pricing-context');
        if (contextSpan) {
          contextSpan.classList.add('pricing-plan-context');
        }
      }

      // Style description paragraphs
      if (el.classList.contains('pricing-description')) {
        el.classList.add('pricing-plan-description');
      }

      // Style feature section titles (h3)
      if (el.tagName === 'H3') {
        el.classList.add('pricing-plan-features-title');
      }

      // Style feature lists
      if (el.tagName === 'UL') {
        el.classList.add('pricing-plan-features');
      }

      // Style CTA button wrapper
      if (el.classList.contains('button-wrapper') || (el.tagName === 'P' && el.querySelector('a.button'))) {
        el.classList.add('pricing-plan-cta');
      }
    });

    // Check if this is the highlighted card (Team / Most popular)
    const eyebrow = cell.querySelector('.pricing-eyebrow, .pricing-plan-eyebrow');
    if (eyebrow && eyebrow.textContent.toLowerCase().includes('most popular')) {
      card.classList.add('pricing-plan-highlighted');
    }

    // Move content into card
    card.append(...cell.children);
    cardsWrapper.append(card);
  });

  // Clear original content and add cards wrapper
  block.textContent = '';
  block.append(cardsWrapper);
}
