export default function decorate(block) {
  const rows = [...block.children];

  // Row 0: Featured story (image | h2 + description + category link)
  // Row 1: Featured articles heading
  // Row 2: Article card 1 (image | text + category link)
  // Row 3: Article card 2 (image | text + category link)
  // Row 4: CTA button

  // Create two-column layout
  const leftColumn = document.createElement('div');
  leftColumn.className = 'trending-story-featured';

  const rightColumn = document.createElement('div');
  rightColumn.className = 'trending-story-articles';

  // Featured story (row 0) → left column
  // Source order: h2 heading → image → description → category link
  if (rows[0]) {
    rows[0].classList.add('trending-story-feature');
    const cols = [...rows[0].children];
    // cols[0] = image div, cols[1] = text div (h2, description, link)
    if (cols.length >= 2) {
      const imageDiv = cols[0];
      const textDiv = cols[1];
      // Extract h2 from text div and place before image
      const h2 = textDiv.querySelector('h2');
      // Get remaining text content (paragraphs with description + link)
      const textContent = document.createElement('div');
      textContent.className = 'trending-story-feature-text';
      [...textDiv.querySelectorAll('p')].forEach((p) => textContent.append(p));
      // Rebuild row: h2, image, text
      rows[0].textContent = '';
      if (h2) rows[0].append(h2);
      imageDiv.classList.add('trending-story-feature-img');
      rows[0].append(imageDiv);
      rows[0].append(textContent);
    }
    leftColumn.append(rows[0]);
  }

  // Featured articles heading (row 1) → right column
  if (rows[1]) {
    rows[1].classList.add('trending-story-articles-heading');
    rightColumn.append(rows[1]);
  }

  // Article cards (rows 2-3) → right column list
  const articlesList = document.createElement('div');
  articlesList.className = 'trending-story-list';

  [rows[2], rows[3]].forEach((row) => {
    if (row) {
      row.classList.add('trending-story-card');
      articlesList.append(row);
    }
  });
  rightColumn.append(articlesList);

  // CTA button (row 4) → right column bottom
  if (rows[4]) {
    rows[4].classList.add('trending-story-cta');
    // Style the link as a button
    const link = rows[4].querySelector('a');
    if (link) {
      link.classList.add('trending-story-button');
    }
    rightColumn.append(rows[4]);
  }

  // Clear and rebuild
  block.textContent = '';
  block.append(leftColumn, rightColumn);
}
