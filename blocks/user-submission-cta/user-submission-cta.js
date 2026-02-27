export default function decorate(block) {
  // Get the single row with two columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  row.classList.add('user-submission-cta-row');

  const columns = row.querySelectorAll(':scope > div');

  // Left column: search form area
  if (columns[0]) {
    columns[0].classList.add('user-submission-cta-search');

    // Find the placeholder paragraph (second <p>) and convert to an input
    const heading = columns[0].querySelector('h2');
    const paragraphs = columns[0].querySelectorAll('p');

    if (paragraphs.length >= 1) {
      const placeholderText = paragraphs[0].textContent.trim();

      // Build form
      const form = document.createElement('form');
      form.classList.add('user-submission-cta-form');
      form.setAttribute('action', '/vr/en_us/search');
      form.setAttribute('method', 'GET');

      const input = document.createElement('input');
      input.type = 'text';
      input.name = 'search';
      input.placeholder = placeholderText;
      input.setAttribute('aria-label', 'search site');
      input.autocomplete = 'off';
      input.required = true;

      // Get submit button text from the strong/a in the second paragraph
      let submitText = 'Submit';
      if (paragraphs[1]) {
        const link = paragraphs[1].querySelector('a');
        if (link) submitText = link.textContent.trim();
      }

      const button = document.createElement('button');
      button.type = 'submit';
      button.textContent = submitText;

      form.append(input, button);

      // Replace paragraphs with form
      [...paragraphs].forEach((p) => p.remove());

      // Insert form after heading
      if (heading) {
        heading.after(form);
      } else {
        columns[0].append(form);
      }
    }
  }

  // Right column: popular searches
  if (columns[1]) {
    columns[1].classList.add('user-submission-cta-popular');

    // Style the links as tags
    const links = columns[1].querySelectorAll('a');
    links.forEach((link) => {
      link.classList.add('user-submission-cta-tag');
    });
  }
}
