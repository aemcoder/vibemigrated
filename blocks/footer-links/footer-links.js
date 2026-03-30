export default async function decorate(block) {
  // The footer-links block has 2 rows:
  // Row 1: top region with 4 columns (AZ websites, Resources, Quick links, Social)
  // Row 2: bottom region with logo, utility links, copyright
  const rows = [...block.children];

  // No major DOM restructuring needed - the CSS handles the layout
  // Just ensure link lists don't get mangled by EDS button decoration
  rows.forEach((row) => {
    const cells = [...row.children];
    cells.forEach((cell) => {
      // Remove any button-container classes added by EDS to list links
      cell.querySelectorAll('.button-container').forEach((bc) => {
        bc.classList.remove('button-container');
      });
      cell.querySelectorAll('a.button').forEach((btn) => {
        btn.classList.remove('button');
      });
    });
  });
}
