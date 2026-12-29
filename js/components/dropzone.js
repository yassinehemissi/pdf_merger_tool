// The empty-state box, plus dropping files anywhere in the window.
function initDropzone() {
  const highlight = (on) => document.body.classList.toggle('dragging', on);
  const hasFiles = (e) => e.dataTransfer.types.includes('Files');

  $('empty').onclick = () => openFilePicker();
  store.subscribe(() => {
    $('empty').hidden = store.pages.length > 0;
  });

  addEventListener('dragover', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    highlight(true);
  });
  addEventListener('dragleave', (e) => {
    if (!e.relatedTarget) highlight(false);
  });
  addEventListener('drop', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    highlight(false);
    addFiles(e.dataTransfer.files);
  });
}
