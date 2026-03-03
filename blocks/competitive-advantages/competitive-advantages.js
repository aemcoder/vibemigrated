export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('competitive-advantages-card');

      // Gather all content elements
      const picture = col.querySelector('picture');
      const allParagraphs = [...col.querySelectorAll('p')];

      // Find the CTA: paragraph containing a link (may have been wrapped as button-wrapper by EDS)
      let ctaParagraph = null;
      let bodyParagraphs = [];

      allParagraphs.forEach((p) => {
        const link = p.querySelector('a');
        if (link && !p.querySelector('strong') && !p.querySelector('picture')) {
          ctaParagraph = p;
        } else if (!p.querySelector('picture')) {
          bodyParagraphs.push(p);
        }
      });

      // Also check for button-wrapper that EDS may have created
      const buttonWrapper = col.querySelector('.button-wrapper') || col.querySelector('p.button-container');
      if (buttonWrapper && !ctaParagraph) {
        ctaParagraph = buttonWrapper;
      } else if (buttonWrapper && buttonWrapper !== ctaParagraph) {
        ctaParagraph = buttonWrapper;
      }

      // Clear the column and rebuild in correct order
      col.innerHTML = '';

      // 1. Image
      if (picture) {
        const imgWrapper = document.createElement('div');
        imgWrapper.classList.add('competitive-advantages-image');
        imgWrapper.append(picture);
        col.append(imgWrapper);
      }

      // 2. Body text
      if (bodyParagraphs.length) {
        const textWrapper = document.createElement('div');
        textWrapper.classList.add('competitive-advantages-text');
        bodyParagraphs.forEach((p) => {
          // Remove any button classes that EDS might have added
          p.classList.remove('button-wrapper', 'button-container');
          textWrapper.append(p);
        });
        col.append(textWrapper);
      }

      // 3. CTA link at bottom
      if (ctaParagraph) {
        ctaParagraph.classList.add('competitive-advantages-cta');
        ctaParagraph.classList.remove('button-wrapper', 'button-container');
        const link = ctaParagraph.querySelector('a');
        if (link) {
          // Remove EDS button classes
          link.classList.remove('button', 'primary', 'secondary', 'accent');
          // Add chevron
          if (!link.querySelector('.competitive-advantages-chevron')) {
            const chevron = document.createElement('span');
            chevron.classList.add('competitive-advantages-chevron');
            chevron.textContent = '\u203A';
            link.append(chevron);
          }
        }
        col.append(ctaParagraph);
      }
    });
  });
}
