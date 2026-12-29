let movingCard = null; // card being dragged to a new position

// `onEnd` runs after every drag; redrawing there puts the card back if the drag was cancelled.
function makeSortable(card, onEnd) {
  card.draggable = true;
  card.ondragstart = (e) => {
    movingCard = card;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', '');
    setTimeout(() => card.classList.add('moving')); // after the browser takes the drag image
  };
  card.ondragend = () => {
    movingCard = null;
    setTimeout(() => card.classList.remove('moving'));
    onEnd();
  };
}

// Shift cards out of the way while a page is dragged over them.
function previewMove(e) {
  const over = e.target.closest?.('.card');
  if (!over || over === movingCard) return;
  const box = over.getBoundingClientRect();
  const before = e.clientX < box.left + box.width / 2;
  if ((before ? over.previousSibling : over.nextSibling) === movingCard) return;
  over[before ? 'before' : 'after'](movingCard);
}

// Calls `onDrop` with the pages in their new order.
function initSorting(onDrop) {
  addEventListener('dragover', (e) => {
    if (!movingCard) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    previewMove(e);
  });
  addEventListener('drop', (e) => {
    if (!movingCard) return;
    e.preventDefault();
    onDrop([...$('grid').children].map((card) => card.page));
  });
}
