export default function decorate(block) {
  // Get all direct child rows (each represents a pricing card)
  const rows = [...block.children];

  // Create a cards wrapper
  const cardsWrapper = document.createElement('div');
  cardsWrapper.classList.add('pricing-cards-wrapper');

  rows.forEach((row, index) => {
    const card = row.querySelector(':scope > div');
    if (!card) return;

    card.classList.add('pricing-card');

    // Mark the 3rd card (index 2) as highlighted ("Most Popular")
    if (index === 2) {
      card.classList.add('pricing-card-highlighted');
    }

    // Process eyebrow
    const eyebrow = card.querySelector('.card-eyebrow');
    if (eyebrow) {
      eyebrow.classList.add('pricing-eyebrow');
    }

    // Process price display
    const priceDiv = card.querySelector('.card-price');
    if (priceDiv) {
      priceDiv.classList.add('pricing-price');
      const priceContext = priceDiv.querySelector('.card-price-context');
      if (priceContext) {
        priceContext.classList.add('pricing-price-context');
      }
    }

    // Process description
    const desc = card.querySelector('.card-description');
    if (desc) {
      desc.classList.add('pricing-description');
    }

    // Process details title
    const detailsTitle = card.querySelector('.card-details-title');
    if (detailsTitle) {
      detailsTitle.classList.add('pricing-details-title');
    }

    // Process bullet list
    const bullets = card.querySelector('.card-bullets');
    if (bullets) {
      bullets.classList.add('pricing-bullets');
    }

    // Process CTA button row
    const buttonWrapper = card.querySelector('.button-wrapper');
    if (buttonWrapper) {
      buttonWrapper.classList.add('pricing-cta-row');
    }

    // Wrap in row and add to wrapper
    row.classList.add('pricing-card-row');
    cardsWrapper.appendChild(row);
  });

  block.textContent = '';
  block.appendChild(cardsWrapper);
}
