export default function decorate(block) {
  // Find the first paragraph before the heading to use as eyebrow
  const rows = [...block.children];
  rows.forEach((row) => {
    const cells = [...row.children];
    cells.forEach((cell) => {
      const children = [...cell.children];
      children.forEach((child, index) => {
        // First <p> before an <h2> becomes the eyebrow
        if (
          child.tagName === 'P'
          && index < children.length - 1
          && children[index + 1].tagName === 'H2'
        ) {
          child.classList.add('callout-eyebrow');
        }
        // Last <p> after heading becomes the body text
        if (
          child.tagName === 'P'
          && index > 0
          && children[index - 1].tagName === 'H2'
        ) {
          child.classList.add('callout-body');
        }
      });
    });
  });
}
