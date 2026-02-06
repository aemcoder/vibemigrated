export default function decorate(block) {
  // Find the anchor element and add button class
  const link = block.querySelector('a');
  if (link) {
    link.classList.add('button', 'primary');
  }
}
