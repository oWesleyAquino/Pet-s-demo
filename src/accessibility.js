/** Acessibilidade dos formulários nativos, sem alterar os dados ou a validação de domínio. */
export function enhanceForms(root) {
 for (const table of root.querySelectorAll('table')) {
  const labels = [...table.querySelectorAll('thead th')].map(th => th.textContent.trim());
  for (const row of table.querySelectorAll('tbody tr')) {
   [...row.cells].forEach((cell, index) => { cell.dataset.label = labels[index] || ''; });
  }
  const viewport = table.closest('.table-wrap');
  if (viewport) { viewport.tabIndex = 0; viewport.setAttribute('aria-label', 'Tabela de registros'); }
 }
 for (const form of root.querySelectorAll('form')) {
  const error = form.querySelector('.form-error');
  if (!error) continue;
  error.id = `${form.id}-error`;
  error.tabIndex = -1;
  for (const control of form.querySelectorAll('input, select, textarea')) {
   const descriptions = new Set((control.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
   descriptions.add(error.id);
   control.setAttribute('aria-describedby', [...descriptions].join(' '));
  }
 }
}

export function focusError(form) {
 form.querySelector('.form-error')?.focus();
}

document.addEventListener('invalid', event => {
 if (event.target.matches('input, select, textarea')) event.target.setAttribute('aria-invalid', 'true');
}, true);
document.addEventListener('input', event => {
 if (event.target.matches('input, select, textarea') && event.target.validity.valid) event.target.removeAttribute('aria-invalid');
});
