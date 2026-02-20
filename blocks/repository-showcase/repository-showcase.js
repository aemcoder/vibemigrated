export default function decorate(block) {
  const rows = [...block.children];

  // Row 1: Main quote/statistic
  if (rows[0]) {
    rows[0].classList.add('repository-showcase-quote');
  }

  // Row 2: Attribution
  if (rows[1]) {
    rows[1].classList.add('repository-showcase-attribution');
  }
}
