export default function decorate(block) {
  const rows = [...block.children];

  // Detect which card is "highlighted" (Most popular)
  rows.forEach((row) => {
    const cell = row.querySelector(':scope > div');
    if (!cell) return;

    // Create card wrapper
    const card = document.createElement('div');
    card.className = 'pricing-card';

    // Extract eyebrow
    const eyebrow = cell.querySelector('p.eyebrow');
    if (eyebrow) {
      const eyebrowDiv = document.createElement('div');
      eyebrowDiv.className = 'card-eyebrow';
      eyebrowDiv.textContent = eyebrow.textContent;
      card.appendChild(eyebrowDiv);

      // Mark "Most popular" card as highlighted
      if (eyebrow.textContent.toLowerCase().includes('most popular')) {
        card.classList.add('highlighted');
      }
      eyebrow.remove();
    }

    // Extract title (h2)
    const title = cell.querySelector('h2');
    if (title) {
      const titleDiv = document.createElement('div');
      titleDiv.className = 'card-title';
      titleDiv.textContent = title.textContent;
      card.appendChild(titleDiv);
      title.remove();
    }

    // Content wrapper for price + description + features + CTA
    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'card-content-wrapper';

    // Intro section (price + context + description)
    const intro = document.createElement('div');
    intro.className = 'card-intro';

    // Extract price (h3)
    const price = cell.querySelector('h3');
    if (price) {
      const priceDiv = document.createElement('div');
      priceDiv.className = 'card-price';
      priceDiv.textContent = price.textContent;
      intro.appendChild(priceDiv);
      price.remove();
    }

    // Extract price context
    const priceContext = cell.querySelector('p.price-context');
    if (priceContext) {
      const contextDiv = document.createElement('div');
      contextDiv.className = 'card-price-context';
      // Split by br
      const lines = priceContext.innerHTML.split('<br>');
      lines.forEach((line) => {
        const span = document.createElement('span');
        span.textContent = line.trim();
        contextDiv.appendChild(span);
      });
      intro.appendChild(contextDiv);
      priceContext.remove();
    }

    // Extract description (first remaining <p> that is not strong/button)
    const desc = cell.querySelector('p:not(.button-container)');
    if (desc && !desc.querySelector('strong')) {
      const descDiv = document.createElement('div');
      descDiv.className = 'card-description';
      descDiv.textContent = desc.textContent;
      intro.appendChild(descDiv);
      desc.remove();
    }

    contentWrapper.appendChild(intro);

    // Details section (features header + bullet list)
    const details = document.createElement('div');
    details.className = 'card-details';

    // Features header (p with strong)
    const featuresHeader = cell.querySelector('p strong');
    if (featuresHeader) {
      const headerDiv = document.createElement('div');
      headerDiv.className = 'card-details-title';
      headerDiv.textContent = featuresHeader.textContent;
      details.appendChild(headerDiv);
      featuresHeader.closest('p').remove();
    }

    // Feature list (ul)
    const featureList = cell.querySelector('ul');
    if (featureList) {
      featureList.className = 'card-feature-list';
      details.appendChild(featureList);
    }

    contentWrapper.appendChild(details);
    card.appendChild(contentWrapper);

    // CTA button
    const ctaContainer = cell.querySelector('p.button-container');
    if (ctaContainer) {
      const ctaRow = document.createElement('div');
      ctaRow.className = 'card-cta';
      const link = ctaContainer.querySelector('a');
      if (link) {
        link.className = 'pricing-button';
        ctaRow.appendChild(link);
      }
      card.appendChild(ctaRow);
      ctaContainer.remove();
    }

    // Replace original row content
    row.textContent = '';
    row.appendChild(card);
  });
}
