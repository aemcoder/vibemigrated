export default function decorate(block) {
  const rows = [...block.children];

  // First row = left panel (image background + account content)
  if (rows[0]) {
    const leftPanel = rows[0];
    leftPanel.classList.add('account-management-panel', 'account-management-panel-left');

    const cols = [...leftPanel.children];
    // First column has the image — use as background
    if (cols[0]) {
      const pic = cols[0].querySelector('picture');
      if (pic) {
        const img = pic.querySelector('img');
        if (img) {
          leftPanel.style.backgroundImage = `url(${img.src})`;
        }
        cols[0].classList.add('account-management-bg');
        cols[0].style.display = 'none';
      }
    }
    // Second column has the text content
    if (cols[1]) {
      cols[1].classList.add('account-management-content');

      // Mark eyebrow text (first <strong> in a <p>)
      const firstStrong = cols[1].querySelector('p strong');
      if (firstStrong) {
        firstStrong.parentElement.classList.add('account-management-eyebrow');
      }

      // Style the text link (non-button link "Have One? Log In")
      // EDS auto-decorates links inside <p> — find the login link and strip button styling
      const links = cols[1].querySelectorAll('a');
      links.forEach((link) => {
        const text = link.textContent.trim().toLowerCase();
        if (text.includes('log in') || text.includes('login')) {
          link.classList.remove('button', 'primary', 'secondary', 'accent');
          link.classList.add('account-management-text-link');
          // Also strip button-wrapper from parent paragraph
          const parentP = link.closest('p');
          if (parentP) {
            parentP.classList.remove('button-wrapper');
            parentP.classList.add('account-management-login-wrapper');
          }
        }
      });
    }
  }

  // Second row = right panel (newsletter)
  if (rows[1]) {
    const rightPanel = rows[1];
    rightPanel.classList.add('account-management-panel', 'account-management-panel-right');

    const contentCol = rightPanel.children[0];
    if (contentCol) {
      contentCol.classList.add('account-management-content');

      // Mark eyebrow
      const firstStrong = contentCol.querySelector('p strong');
      if (firstStrong) {
        firstStrong.parentElement.classList.add('account-management-eyebrow');
      }

      // Find placeholder text and button, replace with email form
      const allP = [...contentCol.querySelectorAll('p')];
      let placeholderP = null;
      let buttonP = null;

      allP.forEach((p) => {
        if (p.textContent.trim() === 'Your Email Address') {
          placeholderP = p;
        }
        const link = p.querySelector('a');
        if (link && link.textContent.trim().toLowerCase().includes('sign up')) {
          buttonP = p;
        }
      });

      // Create the form
      const form = document.createElement('form');
      form.classList.add('account-management-form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
      });

      const formGroup = document.createElement('div');
      formGroup.classList.add('account-management-form-group');

      const input = document.createElement('input');
      input.type = 'email';
      input.placeholder = 'Your Email Address';
      input.required = true;
      input.setAttribute('aria-label', 'Your Email Address');
      input.classList.add('account-management-email-input');

      const submitBtn = document.createElement('button');
      submitBtn.type = 'submit';
      submitBtn.classList.add('account-management-signup-btn');
      submitBtn.textContent = 'Sign up Now';

      formGroup.append(input, submitBtn);
      form.append(formGroup);

      // Replace placeholder and button with form
      if (placeholderP) placeholderP.remove();
      if (buttonP) {
        buttonP.replaceWith(form);
      } else {
        contentCol.append(form);
      }
    }
  }
}
