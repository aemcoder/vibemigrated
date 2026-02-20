export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  const row = rows[0];
  const cols = [...row.children];

  if (cols[0]) cols[0].classList.add('footer-links-info');
  if (cols[1]) cols[1].classList.add('footer-links-resources');
  if (cols[2]) cols[2].classList.add('footer-links-quick');
  if (cols[3]) cols[3].classList.add('footer-links-social');

  // Style social media list items as icon circles
  if (cols[3]) {
    const socialList = cols[3].querySelector('ul');
    if (socialList) {
      socialList.classList.add('social-icons');
      const items = socialList.querySelectorAll('li');
      items.forEach((item) => {
        const link = item.querySelector('a');
        if (link) {
          const text = link.textContent.trim().toLowerCase();
          link.classList.add('social-icon');
          link.setAttribute('aria-label', link.textContent.trim());
          link.dataset.platform = text;
        }
      });
    }
  }

  // Add classes to info column paragraphs
  if (cols[0]) {
    const paragraphs = cols[0].querySelectorAll('p');
    if (paragraphs.length >= 2) {
      paragraphs[0].classList.add('footer-links-description');
      paragraphs[paragraphs.length - 1].classList.add('footer-links-veeva');
    }
  }
}
