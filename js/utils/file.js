const isPdf = (file) =>
  file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
const isImage = (file) => file.type.startsWith('image/');
const withoutExtension = (name) => name.replace(/\.[^.]+$/, '');

function downloadBytes(bytes, name) {
  const url = URL.createObjectURL(
    new Blob([bytes], { type: 'application/pdf' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
