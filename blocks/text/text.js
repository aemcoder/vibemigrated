export default function decorate(block) {
  // Text block is simple - just ensure proper structure
  // The block content is already semantic paragraphs
  const paragraphs = block.querySelectorAll('p');
  paragraphs.forEach((p) => {
    p.classList.add('text-content');
  });
}
