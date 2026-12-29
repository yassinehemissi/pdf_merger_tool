function renderToolbar() {
  const n = store.pages.length;
  $('count').textContent = store.loading
    ? 'Loading…'
    : n
      ? `${n} page${n > 1 ? 's' : ''}`
      : '';
  $('add').hidden = $('download').hidden = $('clear').hidden = !n;
  $('undo').hidden = !store.history.length;
}

function initToolbar() {
  $('add').onclick = () => openFilePicker();
  $('undo').onclick = () => store.undo();
  $('clear').onclick = () => {
    hideError();
    store.clear();
  };
  $('download').onclick = async () => {
    $('download').disabled = true;
    await exportPdf();
    $('download').disabled = false;
  };
  store.subscribe(renderToolbar);
}
