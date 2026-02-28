export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the header (title + subtitle)
  const headerRow = rows[0];
  const headerDiv = document.createElement('div');
  headerDiv.className = 'faq-section-header';
  // The first column of the first row contains the heading and subtitle
  const headerContent = headerRow.querySelector('div');
  if (headerContent) {
    headerDiv.innerHTML = headerContent.innerHTML;
  }

  // Build accordion items from remaining rows
  const accordionDiv = document.createElement('div');
  accordionDiv.className = 'faq-section-items';

  for (let i = 1; i < rows.length; i++) {
    const cols = [...rows[i].children];
    const question = cols[0]?.textContent.trim() || '';
    const answer = cols[1]?.innerHTML || '';

    const details = document.createElement('details');
    details.className = 'faq-item';

    const summary = document.createElement('summary');
    summary.className = 'faq-question';
    summary.innerHTML = `<span>${question}</span><span class="faq-icon" aria-hidden="true"></span>`;

    const answerDiv = document.createElement('div');
    answerDiv.className = 'faq-answer';
    answerDiv.innerHTML = answer;

    details.append(summary, answerDiv);
    accordionDiv.append(details);
  }

  // Replace block content with structured layout
  block.textContent = '';
  block.append(headerDiv, accordionDiv);
}
