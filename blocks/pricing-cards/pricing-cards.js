export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    row.classList.add('pricing-card');

    const cell = row.querySelector(':scope > div');
    if (!cell) return;

    // Find elements
    const eyebrow = cell.querySelector('h3');
    const planName = cell.querySelector('h2');
    const paragraphs = [...cell.querySelectorAll(':scope > p')];
    const featureTitle = cell.querySelector('h4');
    const featureList = cell.querySelector('ul');

    // Build card structure
    const card = document.createElement('div');
    card.classList.add('pricing-card-inner');

    // Header section (eyebrow + plan name)
    if (eyebrow || planName) {
      const header = document.createElement('div');
      header.classList.add('pricing-card-header');
      if (eyebrow) header.append(eyebrow);
      if (planName) header.append(planName);
      card.append(header);
    }

    // Price section (first paragraph with <strong> = price, next paragraph = description)
    const priceP = paragraphs.find((p) => p.querySelector('strong'));
    const descP = paragraphs.find((p) => !p.querySelector('strong') && !p.querySelector('a') && !p.querySelector('button'));

    if (priceP || descP) {
      const intro = document.createElement('div');
      intro.classList.add('pricing-card-intro');

      if (priceP) {
        const priceWrapper = document.createElement('div');
        priceWrapper.classList.add('pricing-card-price');
        priceWrapper.append(priceP);
        intro.append(priceWrapper);
      }

      if (descP) {
        const descWrapper = document.createElement('div');
        descWrapper.classList.add('pricing-card-description');
        descWrapper.append(descP);
        intro.append(descWrapper);
      }

      card.append(intro);
    }

    // Features section (title + list)
    if (featureTitle || featureList) {
      const details = document.createElement('div');
      details.classList.add('pricing-card-details');
      if (featureTitle) details.append(featureTitle);
      if (featureList) details.append(featureList);
      card.append(details);
    }

    // CTA button (paragraph with <a> or <button>)
    const ctaP = paragraphs.find((p) => p.querySelector('a') || p.querySelector('button'));
    if (ctaP) {
      const ctaRow = document.createElement('div');
      ctaRow.classList.add('pricing-card-cta');
      ctaRow.append(ctaP);
      card.append(ctaRow);
    }

    // Replace cell contents
    cell.textContent = '';
    cell.append(card);
  });
}
