/**
 * Pricing Overview Block
 * Displays pricing cards in a grid layout
 *
 * Content structure (each row = one pricing card):
 * | Eyebrow | Title | Price | Price Context | Description | Features Title | Features (one per line) | CTA Text | CTA Link | Highlighted (optional) |
 */

export default function decorate(block) {
  const rows = [...block.children];

  // Clear block and create cards container
  block.innerHTML = '';
  const cardsContainer = document.createElement('div');
  cardsContainer.className = 'pricing-cards-container';

  rows.forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 8) return; // Need at least 8 columns for valid card

    const card = document.createElement('div');
    card.className = 'pricing-card';

    // Check for highlighted variant (column 10 or last column)
    const highlightedCol = cols[9]?.textContent?.trim().toLowerCase();
    if (highlightedCol === 'true' || highlightedCol === 'yes' || highlightedCol === 'highlighted') {
      card.classList.add('highlighted');
    }

    // Eyebrow (column 1)
    const eyebrow = document.createElement('div');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = cols[0]?.textContent?.trim() || '';
    card.appendChild(eyebrow);

    // Title (column 2)
    const title = document.createElement('h2');
    title.textContent = cols[1]?.textContent?.trim() || '';
    card.appendChild(title);

    // Price wrapper
    const priceWrapper = document.createElement('div');
    priceWrapper.className = 'price-wrapper';

    // Price (column 3)
    const price = document.createElement('div');
    price.className = 'price';
    price.textContent = cols[2]?.textContent?.trim() || '';
    priceWrapper.appendChild(price);

    // Price context (column 4)
    const priceContext = document.createElement('div');
    priceContext.className = 'price-context';
    const contextText = cols[3]?.textContent?.trim() || '';
    // Split by | to support multiple lines
    priceContext.innerHTML = contextText.split('|').map((line) => line.trim()).join('<br>');
    priceWrapper.appendChild(priceContext);

    card.appendChild(priceWrapper);

    // Description (column 5)
    const description = document.createElement('div');
    description.className = 'description';
    description.textContent = cols[4]?.textContent?.trim() || '';
    card.appendChild(description);

    // Features title (column 6)
    const featuresTitle = document.createElement('div');
    featuresTitle.className = 'features-title';
    featuresTitle.textContent = cols[5]?.textContent?.trim() || '';
    card.appendChild(featuresTitle);

    // Features list (column 7) - split by newlines or <br>
    const featuresList = document.createElement('ul');
    const featuresContent = cols[6]?.innerHTML || '';
    const featuresText = cols[6]?.textContent?.trim() || '';

    // Parse features - handle both HTML breaks and newlines
    let features = [];
    if (featuresContent.includes('<br') || featuresContent.includes('<p>')) {
      // Parse from HTML
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = featuresContent;
      features = tempDiv.textContent.split(/\n/).filter((f) => f.trim());
    } else {
      features = featuresText.split('\n').filter((f) => f.trim());
    }

    features.forEach((feature) => {
      const li = document.createElement('li');
      li.textContent = feature.trim();
      featuresList.appendChild(li);
    });
    card.appendChild(featuresList);

    // CTA Button (columns 8 & 9)
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'button-container';

    const ctaText = cols[7]?.textContent?.trim() || 'Learn More';
    const ctaLink = cols[8]?.querySelector('a')?.href || cols[8]?.textContent?.trim() || '#';

    const button = document.createElement('a');
    button.className = 'button';
    button.href = ctaLink;
    button.textContent = ctaText;
    buttonContainer.appendChild(button);

    card.appendChild(buttonContainer);

    cardsContainer.appendChild(card);
  });

  block.appendChild(cardsContainer);
}
