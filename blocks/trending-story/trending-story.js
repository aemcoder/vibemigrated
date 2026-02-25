export default function decorate(block) {
  const rows = [...block.children];

  // Row 0: Feature story (left column - single column with h2, image, title, category)
  if (rows[0]) {
    rows[0].classList.add('trending-story-feature');
  }

  // Row 1: "Featured articles" section heading
  if (rows[1]) {
    rows[1].classList.add('trending-story-section-heading');
  }

  // Rows 2 & 3: Article cards (image | text)
  if (rows[2]) {
    rows[2].classList.add('trending-story-article');
  }
  if (rows[3]) {
    rows[3].classList.add('trending-story-article');
  }

  // Row 4: CTA button
  if (rows[4]) {
    rows[4].classList.add('trending-story-cta');
  }

  // Optimize images in article cards
  block.querySelectorAll('.trending-story-article picture img').forEach((img) => {
    img.loading = 'lazy';
  });
}
