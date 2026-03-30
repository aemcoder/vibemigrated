export default async function decorate(block) {
  // Add data-label attributes to social media links for icon display
  const socialCol = block.querySelector(':scope > div > div:nth-child(4)');
  if (socialCol) {
    const socialLinks = socialCol.querySelectorAll('a');
    socialLinks.forEach((link) => {
      const text = link.textContent.trim();
      // Map text to short labels for the circular icons
      const labelMap = {
        LinkedIn: 'in',
        Instagram: 'IG',
        Facebook: 'f',
        Twitter: '𝕏',
        YouTube: '▶',
        Glassdoor: 'GD',
      };
      link.setAttribute('data-label', labelMap[text] || text.charAt(0));
      link.setAttribute('aria-label', text);
    });
  }
}
