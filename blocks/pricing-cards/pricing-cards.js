export default function decorate(block) {
  // Get all card rows (direct children divs)
  const cards = [...block.children];

  // Create wrapper for the card grid
  const cardGrid = document.createElement('div');
  cardGrid.classList.add('pricing-cards-grid');

  cards.forEach((cardRow) => {
    const cardContent = cardRow.querySelector(':scope > div');
    if (!cardContent) return;

    const card = document.createElement('div');
    card.classList.add('pricing-card');

    // Parse the content structure within each card
    const children = [...cardContent.children];

    // Build card sections
    let cardHeader = document.createElement('div');
    cardHeader.classList.add('pricing-card-header');

    let cardBody = document.createElement('div');
    cardBody.classList.add('pricing-card-body');

    let cardFooter = document.createElement('div');
    cardFooter.classList.add('pricing-card-footer');

    let inFeatures = false;

    children.forEach((el) => {
      // Eyebrow (em inside p)
      const emEl = el.querySelector('em');
      if (emEl && el.tagName === 'P' && !inFeatures) {
        const eyebrow = document.createElement('p');
        eyebrow.classList.add('pricing-card-eyebrow');
        eyebrow.textContent = emEl.textContent;
        // Check if this is the highlighted/popular card
        if (emEl.textContent.toLowerCase().includes('most popular')) {
          card.classList.add('pricing-card-highlighted');
        }
        cardHeader.appendChild(eyebrow);
        return;
      }

      // Plan name (h2)
      if (el.tagName === 'H2') {
        const title = document.createElement('h2');
        title.classList.add('pricing-card-title');
        title.textContent = el.textContent;
        cardHeader.appendChild(title);
        return;
      }

      // Price (h3)
      if (el.tagName === 'H3') {
        const price = document.createElement('div');
        price.classList.add('pricing-card-price');
        price.textContent = el.textContent;
        cardHeader.appendChild(price);
        return;
      }

      // Button / CTA
      const buttonLink = el.querySelector('a.button, button.button');
      if (buttonLink) {
        const ctaWrapper = document.createElement('div');
        ctaWrapper.classList.add('pricing-card-cta');
        ctaWrapper.appendChild(buttonLink.cloneNode(true));
        cardFooter.appendChild(ctaWrapper);
        return;
      }

      // Feature list title (strong inside p)
      const strongEl = el.querySelector('strong');
      if (strongEl && el.tagName === 'P') {
        inFeatures = true;
        const featTitle = document.createElement('p');
        featTitle.classList.add('pricing-card-features-title');
        featTitle.textContent = strongEl.textContent;
        cardBody.appendChild(featTitle);
        return;
      }

      // Feature list (ul)
      if (el.tagName === 'UL') {
        const featureList = el.cloneNode(true);
        featureList.classList.add('pricing-card-features');
        cardBody.appendChild(featureList);
        return;
      }

      // Price context or description (p)
      if (el.tagName === 'P') {
        const text = el.textContent.trim();
        if (text.startsWith('per ')) {
          const context = document.createElement('p');
          context.classList.add('pricing-card-price-context');
          context.textContent = text;
          cardHeader.appendChild(context);
        } else {
          const desc = document.createElement('p');
          desc.classList.add('pricing-card-description');
          desc.textContent = text;
          cardHeader.appendChild(desc);
        }
      }
    });

    card.appendChild(cardHeader);
    card.appendChild(cardBody);
    card.appendChild(cardFooter);
    cardGrid.appendChild(card);
  });

  // Clear and replace block content
  block.textContent = '';
  block.appendChild(cardGrid);
}
