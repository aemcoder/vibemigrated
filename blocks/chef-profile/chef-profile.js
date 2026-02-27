export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row, index) => {
    const cols = [...row.children];
    const hasImage = row.querySelector('picture');

    if (index === 0 && !hasImage) {
      // Header row — section eyebrow, title, description
      row.classList.add('chef-profile-header');
      const firstP = cols[0]?.querySelector('p em');
      if (firstP) {
        firstP.parentElement.classList.add('chef-profile-section-eyebrow');
      }
      return;
    }

    // Card rows
    if (cols[0]) {
      cols[0].classList.add('chef-profile-image');
    }
    if (cols[1]) {
      cols[1].classList.add('chef-profile-content');
      const eyebrow = cols[1].querySelector('p em');
      if (eyebrow) {
        eyebrow.parentElement.classList.add('chef-profile-eyebrow');
      }
      const paragraphs = cols[1].querySelectorAll('p:not(.chef-profile-eyebrow)');
      paragraphs.forEach((p) => {
        p.classList.add('chef-profile-recipe');
      });
    }
  });
}
