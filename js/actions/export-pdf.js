async function exportPdf() {
  hideError();
  try {
    downloadBytes(
      await buildPdf(store.pages),
      `${store.baseName || 'document'}-new.pdf`,
    );
  } catch (e) {
    showError(`Could not create the PDF: ${e.message}`);
  }
}
