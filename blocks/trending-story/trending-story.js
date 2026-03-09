export default function decorate(block) {
  const rows = [...block.children];

  // Row 0: Feature story (single column with heading, image, title, category)
  if (rows[0]) {
    rows[0].classList.add('trending-story-feature');
  }

  // Row 1: "Featured articles" section header
  if (rows[1]) {
    rows[1].classList.add('trending-story-articles-header');
  }

  // Rows 2..n-1: Article cards (two columns: image | text)
  for (let i = 2; i < rows.length; i += 1) {
    const row = rows[i];
    const hasImage = row.querySelector('img');
    const hasStrong = row.querySelector('strong');

    if (hasImage) {
      row.classList.add('trending-story-article');
    } else if (hasStrong || (!hasImage && row.querySelector('a'))) {
      // Last row with CTA button
      row.classList.add('trending-story-cta');
    }
  }

  // Wrap category links with em tags as tag styling
  block.querySelectorAll('em a').forEach((link) => {
    link.classList.add('trending-story-tag');
  });

  // Style the CTA button
  block.querySelectorAll('.trending-story-cta a').forEach((link) => {
    link.classList.add('trending-story-button');
  });

  // Optimize image loading
  block.querySelectorAll('img').forEach((img) => {
    img.loading = 'eager';
  });
}
