const cards = new WeakMap(); // page -> its card, so thumbnails are drawn only once

function getCard(page) {
  if (!cards.has(page)) {
    const card = createPageCard(page, {
      onInsert: () => openFilePicker(page),
      onRemove: () => removeAndFocusNext(page),
    });
    makeSortable(card, renderGrid);
    cards.set(page, card);
  }
  return cards.get(page);
}

function removeAndFocusNext(page) {
  const at = store.pages.indexOf(page);
  store.removePage(page);
  const next = store.pages[at] || store.pages[at - 1];
  if (next)
    getCard(next).querySelector('.remove').focus({ preventScroll: true });
}

function renderGrid() {
  const ordered = store.pages.map(getCard);
  ordered.forEach((card, i) => setCardNumber(card, i + 1));
  $('grid').replaceChildren(...ordered);
}

function initPageGrid() {
  store.subscribe(renderGrid);
  initSorting((order) => {
    if (order.some((page, i) => page !== store.pages[i])) store.setPages(order);
  });
}
