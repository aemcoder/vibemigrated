export default function decorate(block) {
  // Get the single row containing all columns
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-information-row');

    // Add classes to each column
    const columns = row.querySelectorAll(':scope > div');
    columns.forEach((col, index) => {
      col.classList.add('footer-information-col');
      if (index === 0) col.classList.add('footer-information-col-info');
      if (index === 1) col.classList.add('footer-information-col-resources');
      if (index === 2) col.classList.add('footer-information-col-quicklinks');
      if (index === 3) col.classList.add('footer-information-col-social');
    });
  }

  // Style the social media links as icon circles with abbreviations
  const socialCol = block.querySelector('.footer-information-col-social');
  if (socialCol) {
    const abbreviations = {
      linkedin: 'in',
      instagram: '\u{1F4F7}',
      facebook: 'f',
      twitter: '𝕏',
      youtube: '▶',
      glassdoor: 'G',
    };
    const links = socialCol.querySelectorAll('ul a');
    links.forEach((link) => {
      link.classList.add('social-icon');
      const text = link.textContent.trim();
      if (text) {
        link.setAttribute('aria-label', text);
        const key = text.toLowerCase();
        const abbr = abbreviations[key] || text.charAt(0);
        link.textContent = abbr;
      }
    });
  }

  // Add separator class to hr elements
  const hrs = block.querySelectorAll('hr');
  hrs.forEach((hr) => hr.classList.add('footer-separator'));
}
