export default function decorate(block) {
  // Find all button wrappers and group them into a single CTA row
  const buttons = block.querySelectorAll('.button-container');
  if (buttons.length > 0) {
    const ctaRow = document.createElement('div');
    ctaRow.classList.add('cta-columns-buttons');
    buttons.forEach((btn) => {
      ctaRow.append(btn);
    });
    // Insert the CTA row after the heading
    const heading = block.querySelector('h2');
    if (heading) {
      heading.insertAdjacentElement('afterend', ctaRow);
    } else {
      block.querySelector(':scope > div > div').append(ctaRow);
    }
  }
}
