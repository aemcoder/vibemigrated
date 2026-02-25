export default function decorate(block) {
  const rows = [...block.children];

  // Create the two-column layout
  const feature = document.createElement('div');
  feature.className = 'trending-story-feature';

  const sidebar = document.createElement('div');
  sidebar.className = 'trending-story-sidebar';

  // Add section heading for feature (left column)
  const featureHeading = document.createElement('h2');
  featureHeading.className = 'trending-story-heading';
  featureHeading.textContent = 'Trending story';
  feature.appendChild(featureHeading);

  // Add section heading for sidebar (right column)
  const sidebarHeading = document.createElement('h2');
  sidebarHeading.className = 'trending-story-heading';
  sidebarHeading.textContent = 'Featured articles';
  sidebar.appendChild(sidebarHeading);

  rows.forEach((row, index) => {
    if (index === 0) {
      // First row is the featured/main story
      row.classList.add('trending-story-feature-card');
      const cols = [...row.children];
      if (cols[0]) cols[0].classList.add('trending-story-feature-image');
      if (cols[1]) cols[1].classList.add('trending-story-feature-body');
      feature.appendChild(row);
    } else {
      const hasImage = row.querySelector('img');
      const isLastRow = index === rows.length - 1;
      if (!hasImage && isLastRow) {
        // CTA row (no image, last row)
        row.classList.add('trending-story-cta');
        const link = row.querySelector('a');
        if (link) {
          link.classList.add('trending-story-button');
        }
        sidebar.appendChild(row);
      } else {
        // Sidebar article card
        row.classList.add('trending-story-sidebar-card');
        const cols = [...row.children];
        if (cols[0]) cols[0].classList.add('trending-story-sidebar-image');
        if (cols[1]) cols[1].classList.add('trending-story-sidebar-body');
        sidebar.appendChild(row);
      }
    }
  });

  // Clear block and append the two columns
  block.textContent = '';
  block.appendChild(feature);
  block.appendChild(sidebar);
}
