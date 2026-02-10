export default function decorate(block) {
  // Get all rows in the block
  const rows = [...block.children];

  if (rows.length > 0) {
    const row = rows[0];
    const columns = [...row.children];

    // Add column-specific classes
    columns.forEach((col, index) => {
      col.classList.add('footer-primary-column');
      col.classList.add(`footer-primary-column-${index + 1}`);

      // Process social links in column 2
      if (index === 1) {
        const socialLinks = col.querySelectorAll('a[href*="facebook"], a[href*="instagram"], a[href*="twitter"], a[href*="linkedin"]');
        if (socialLinks.length > 0) {
          const socialWrapper = document.createElement('div');
          socialWrapper.className = 'footer-social-links';
          socialLinks.forEach(link => {
            link.classList.add('footer-social-link');
            // Move links to wrapper if they have a common parent
            socialWrapper.appendChild(link.cloneNode(true));
          });
          // Find the "Follow Us" section and append social links
          const followUsHeading = [...col.querySelectorAll('h2, h3, h4')].find(h =>
            h.textContent.toLowerCase().includes('follow')
          );
          if (followUsHeading) {
            // Remove original social links paragraphs
            socialLinks.forEach(link => {
              const parent = link.closest('p');
              if (parent) parent.remove();
            });
            followUsHeading.after(socialWrapper);
          }
        }
      }

      // Process opening hours in column 4
      if (index === 3) {
        const paragraphs = col.querySelectorAll('p');
        paragraphs.forEach(p => {
          if (p.textContent.includes('_') || p.textContent.match(/\d{2}:\d{2}/)) {
            p.classList.add('hours-row');
          }
        });
      }
    });
  }
}
