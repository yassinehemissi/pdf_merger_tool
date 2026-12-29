let insertAfter = null; // page the chosen files go after; null = at the end

function openFilePicker(after = null) {
  insertAfter = after;
  $('file').click();
}

function initFilePicker() {
  $('file').onchange = () => {
    addFiles($('file').files, insertAfter);
    $('file').value = ''; // lets the same file be chosen again
  };
}
