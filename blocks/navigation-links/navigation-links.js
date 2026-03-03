export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols.length < 2) return;

  // Image column
  cols[0].classList.add('navigation-links-image');

  // Text column
  cols[1].classList.add('navigation-links-content');

  // Find breadcrumb — first child div containing links
  const contentChildren = [...cols[1].children];
  const breadcrumbDiv = contentChildren.find(
    (el) => el.tagName === 'DIV' && el.querySelector('a'),
  );
  if (breadcrumbDiv) {
    breadcrumbDiv.classList.add('navigation-links-breadcrumb');
    // Remove any existing separator spans (we'll use CSS)
    breadcrumbDiv.querySelectorAll('.breadcrumb-separator').forEach((sep) => sep.remove());
  }

  // Find heading
  const heading = cols[1].querySelector('h1, h2, h3');
  if (heading) {
    heading.classList.add('navigation-links-heading');
  }

  // Find meta section — last div that isn't the breadcrumb
  const lastDiv = [...cols[1].querySelectorAll(':scope > div')].filter(
    (d) => d !== breadcrumbDiv,
  ).pop();
  if (lastDiv) {
    lastDiv.classList.add('navigation-links-meta');
  }
}
