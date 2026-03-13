/**
 * Account Links block - displays a grid of logo tiles with links.
 * Each card has a logo image that links to an external account page.
 */
export default function decorate(block) {
  // Get all the card rows
  const rows = [...block.children];

  rows.forEach((row) => {
    // Each row has one column with image + link
    const cell = row.querySelector(':scope > div');
    if (!cell) return;

    row.classList.add('account-links-card');

    // Find the link and image
    const link = cell.querySelector('a');
    const picture = cell.querySelector('picture');

    if (link && picture) {
      // Wrap the image inside the link for clickability
      const wrapper = document.createElement('a');
      wrapper.href = link.href;
      wrapper.title = link.title || '';
      wrapper.target = '_blank';
      wrapper.rel = 'noopener';
      wrapper.classList.add('account-links-card-link');
      wrapper.append(picture);

      // Remove the original paragraph with the link text
      const linkParagraph = link.closest('p');
      if (linkParagraph) linkParagraph.remove();

      // Clear cell and append the linked image
      cell.textContent = '';
      cell.append(wrapper);
    }
  });
}
