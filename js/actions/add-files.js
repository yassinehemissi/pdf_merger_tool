let addQueue = Promise.resolve(); // batches are read one at a time, in the order they were added

async function readPages(file) {
  if (!isPdf(file) && !isImage(file)) throw new Error('not a PDF or image');
  const bytes = isPdf(file)
    ? new Uint8Array(await file.arrayBuffer())
    : await imageToPdf(file);
  return listPages(await openPdf(bytes));
}

async function addBatch(files, after) {
  const added = [],
    errors = [];
  for (const file of files) {
    try {
      added.push(...(await readPages(file)));
      store.baseName ||= withoutExtension(file.name);
    } catch (e) {
      errors.push(`${file.name}: ${e.message}`);
    }
  }
  if (added.length) store.insertPages(added, after);
  store.setLoading(-1);
  if (errors.length) showError(errors.join('\n'));
}

// Inserts the files' pages after the given page, or at the end.
function addFiles(fileList, after = null) {
  const files = [...fileList];
  if (!files.length) return;
  hideError();
  store.setLoading(+1);
  addQueue = addQueue.then(() => addBatch(files, after));
}
