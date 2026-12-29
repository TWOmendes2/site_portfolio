const status = document.querySelector('#copy-status');

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-copy-color]');
  if (!button) return;
  const color = button.dataset.copyColor;
  try {
    await navigator.clipboard.writeText(color);
    status.textContent = `${color} copiado.`;
  } catch {
    status.textContent = `Código ${color}: selecione e copie.`;
  }
});