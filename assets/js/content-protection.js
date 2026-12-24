function isEditable(target) {
  return target instanceof Element && Boolean(target.closest('input, textarea, [contenteditable="true"]'));
}

document.addEventListener('contextmenu', (event) => {
  if (!isEditable(event.target)) event.preventDefault();
});

document.addEventListener('copy', (event) => {
  if (!isEditable(event.target)) event.preventDefault();
});

document.addEventListener('dragstart', (event) => {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
});
