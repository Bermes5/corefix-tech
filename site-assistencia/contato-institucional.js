(() => {
  'use strict';

  function redirectLegacyAutomationLink() {
    if (location.hash === '#automacao') {
      location.replace('sites.html#automacao');
    }
  }

  redirectLegacyAutomationLink();
  window.addEventListener('hashchange', redirectLegacyAutomationLink);

  const emailLink = document.getElementById('email-comercial');
  const copyButton = document.getElementById('copiar-email');
  const status = document.getElementById('email-status');

  copyButton.addEventListener('click', async () => {
    const address = emailLink.textContent.trim();
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = 'E-mail copiado.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(emailLink);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'E-mail selecionado. Copie o endereço manualmente.';
    }
  });
})();
