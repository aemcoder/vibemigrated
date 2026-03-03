export default function decorate(block) {
  // Get the single row with two columns (image + content)
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];
  if (columns.length >= 2) {
    columns[0].classList.add('breakfast-banner-image');
    columns[1].classList.add('breakfast-banner-content');
  }

  // Style the CTA link as a button
  const ctaLink = block.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('breakfast-banner-cta');
    // Remove default button-container pill styling
    const buttonContainer = ctaLink.closest('.button-container');
    if (buttonContainer) {
      buttonContainer.classList.remove('button-container');
      buttonContainer.classList.add('breakfast-banner-cta-container');
    }
    // Remove default button class that EDS adds
    ctaLink.classList.remove('button', 'primary', 'secondary');
  }

  // Style legal text
  const emElements = block.querySelectorAll('em');
  emElements.forEach((em) => {
    em.closest('p')?.classList.add('breakfast-banner-legal');
  });
}
