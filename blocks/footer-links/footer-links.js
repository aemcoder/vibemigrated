export default function decorate(block) {
  // The block renders a horizontal footer bar with:
  // Column 1: Logo image
  // Column 2: Horizontal utility links list
  // Column 3: Copyright text

  // Hide the "utility links" heading (screen-reader only)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }
}
