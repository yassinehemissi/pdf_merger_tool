// The app's state. Components subscribe and redraw themselves when it changes.
const store = {
  pages: [], // in output order
  history: [], // previous `pages` arrays, for undo
  baseName: '', // used to name the download
  loading: 0, // batches of files still being read
  listeners: [],

  subscribe(listener) {
    this.listeners.push(listener);
    listener();
  },
  notify() {
    this.listeners.forEach((listener) => listener());
  },
  setLoading(change) {
    this.loading += change;
    this.notify();
  },
  setPages(pages) {
    this.history.push(this.pages);
    this.pages = pages;
    this.notify();
  },
  insertPages(added, after) {
    const at = this.pages.indexOf(after);
    this.setPages(
      this.pages.toSpliced(at < 0 ? this.pages.length : at + 1, 0, ...added),
    );
  },
  removePage(page) {
    this.setPages(this.pages.filter((p) => p !== page));
  },
  undo() {
    this.pages = this.history.pop();
    this.notify();
  },
  clear() {
    this.pages = [];
    this.history = [];
    this.baseName = '';
    this.notify();
  },
};
