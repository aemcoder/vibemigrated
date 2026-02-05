export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`text-columns-${cols.length}-cols`);

  // Process each column to add semantic classes
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      col.classList.add('text-columns-item');

      // Find and style heading
      const heading = col.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) {
        heading.classList.add('text-columns-heading');
      }

      // Find and style paragraph
      const paragraph = col.querySelector('p');
      if (paragraph) {
        paragraph.classList.add('text-columns-body');
      }
    });
  });
}
