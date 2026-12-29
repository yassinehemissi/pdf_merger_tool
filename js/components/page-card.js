const THUMB_SIZE = 400; // pixels, longest side

// Draw thumbnails only once they scroll near the viewport.
const thumbObserver = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      thumbObserver.unobserve(target);
      drawThumb(target);
    }
  },
  { rootMargin: '300px' },
);

async function drawThumb(card) {
  const thumb = card.querySelector('.thumb');
  try {
    thumb.replaceChildren(await renderPage(card.page, THUMB_SIZE));
  } catch {
    thumb.textContent = 'No preview';
  }
}

function createPageCard(page, { onInsert, onRemove }) {
  const card = document.createElement('div');
  card.className = 'card';
  card.page = page;
  card.innerHTML = `
    <div class="thumb"></div>
    <div class="foot">
      <span></span>
      <button class="icon insert" title="Insert after this page">${ICONS.plus}</button>
      <button class="icon remove" title="Remove page">${ICONS.trash}</button>
    </div>`;
  card.querySelector('.insert').onclick = onInsert;
  card.querySelector('.remove').onclick = onRemove;
  thumbObserver.observe(card);
  return card;
}

function setCardNumber(card, number) {
  card.querySelector('span').textContent = number;
  card
    .querySelector('.insert')
    .setAttribute('aria-label', `Insert after page ${number}`);
  card
    .querySelector('.remove')
    .setAttribute('aria-label', `Remove page ${number}`);
}
