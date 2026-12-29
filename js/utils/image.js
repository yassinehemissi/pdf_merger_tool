const A4_HEIGHT = 842; // points

// Going through a canvas applies the photo's EXIF rotation and supports every browser-readable format.
async function normalizeImage(file) {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext('2d').drawImage(bitmap, 0, 0);
  const type = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
  const blob = await new Promise((done) => canvas.toBlob(done, type, 0.95));
  if (!blob) throw new Error('image is too large');
  return { type, data: await blob.arrayBuffer() };
}

// Returns the bytes of a one-page PDF shaped like the image, no larger than A4 height.
async function imageToPdf(file) {
  try {
    const { type, data } = await normalizeImage(file);
    const doc = await PDFLib.PDFDocument.create();
    const image =
      type === 'image/jpeg'
        ? await doc.embedJpg(data)
        : await doc.embedPng(data);
    const { width, height } = image.scale(
      Math.min(1, A4_HEIGHT / Math.max(image.width, image.height)),
    );
    doc
      .addPage([width, height])
      .drawImage(image, { x: 0, y: 0, width, height });
    return await doc.save();
  } catch {
    throw new Error('this image could not be read');
  }
}
