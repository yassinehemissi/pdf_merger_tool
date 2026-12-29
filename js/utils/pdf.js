// A "source" is an opened PDF: `doc` (pdf-lib) is used for export, `preview` (pdf.js) for thumbnails.
// A "page" is { source, index }: one page of a source.

async function openPdf(bytes) {
  let doc;
  try {
    doc = await PDFLib.PDFDocument.load(bytes, { updateMetadata: false });
    doc.getPageCount();
  } catch (e) {
    throw new Error(
      /encrypted/i.test(e.message)
        ? 'this PDF is password-protected'
        : 'this PDF could not be read',
    );
  }
  // pdf.js takes ownership of the bytes, hence the copy. Eval is off for safety with untrusted PDFs.
  const preview = pdfjsLib.getDocument({
    data: bytes.slice(),
    isEvalSupported: false,
  }).promise;
  preview.catch(() => {}); // reported per page as "No preview"
  return { doc, preview };
}

function listPages(source) {
  return source.doc.getPageIndices().map((index) => ({ source, index }));
}

async function renderPage({ source, index }, maxSize) {
  const page = await (await source.preview).getPage(index + 1);
  const size = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({
    scale: maxSize / Math.max(size.width, size.height),
  });
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  await page.render({ canvasContext: canvas.getContext('2d'), viewport })
    .promise;
  return canvas;
}

async function buildPdf(pages) {
  const out = await PDFLib.PDFDocument.create();
  // Copy each source in one go so its pages keep sharing fonts and images.
  const copies = new Map();
  for (const source of new Set(pages.map((p) => p.source))) {
    const wanted = pages.filter((p) => p.source === source);
    const copied = await out.copyPages(
      source.doc,
      wanted.map((p) => p.index),
    );
    wanted.forEach((p, i) => copies.set(p, copied[i]));
  }
  pages.forEach((p) => out.addPage(copies.get(p)));
  return out.save();
}
