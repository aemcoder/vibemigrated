export default function decorate(block) {
  // First row is the header (title + subtitle)
  const rows = [...block.children];
  const headerRow = rows[0];
  const faqRows = rows.slice(1);

  // Create header section
  const header = document.createElement('div');
  header.className = 'faq-header';
  header.append(...headerRow.children[0].childNodes);
  headerRow.remove();

  // Create FAQ list container
  const faqList = document.createElement('div');
  faqList.className = 'faq-list';

  // Convert each FAQ row into a details/summary accordion item
  faqRows.forEach((row) => {
    const label = row.children[0];
    const body = row.children[1];

    const summary = document.createElement('summary');
    summary.className = 'faq-question';
    const span = document.createElement('span');
    span.append(...label.childNodes);
    summary.append(span);

    const answerDiv = document.createElement('div');
    answerDiv.className = 'faq-answer';
    answerDiv.append(...body.childNodes);

    const details = document.createElement('details');
    details.className = 'faq-item';
    details.append(summary, answerDiv);

    faqList.append(details);
    row.remove();
  });

  block.append(header, faqList);
}
