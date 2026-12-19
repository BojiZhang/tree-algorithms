'use strict';
const byId = id => document.getElementById(id);
const nextPath = byId('reroute');
if (nextPath) {
  const routes = Array.from(document.querySelectorAll('.route'));
  let current = 0;
  nextPath.hidden = false;
  nextPath.addEventListener('click', () => {
    routes[current].style.display = 'none';
    current = (current + 1) % routes.length;
    const active = routes[current];
    active.style.display = 'inline';
    byId('length').textContent = active.dataset.distance;
    byId('path-reading').textContent = 'Path ' + (current + 1) + ' has ' + active.dataset.distance + ' unit edges.';
  });
}
document.querySelectorAll('[data-cite]').forEach(link => {
  const dialog = byId('citation-' + link.dataset.cite);
  if (!dialog || typeof dialog.showModal !== 'function') return;
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    dialog.querySelector('.status').textContent = '';
    dialog.showModal();
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
});
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const pre = byId(button.dataset.copy);
    const status = button.closest('dialog').querySelector('.status');
    try {
      await navigator.clipboard.writeText(pre.textContent);
      status.textContent = 'BibTeX copied.';
    } catch {
      const r = document.createRange();
      r.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(r);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      status.textContent = copied ? 'BibTeX copied.' : 'The citation is selected. Press Ctrl+C or ⌘C to copy.';
      if (copied) selection.removeAllRanges();
    }
  });
});
