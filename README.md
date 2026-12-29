# PDFm

A small PDF tool that runs in your browser. It works offline, and your files never leave your computer.

## Usage

Open `index.html` in your browser. There is nothing to install.

- **Add** PDFs or images by dropping them on the page
- **Insert** after a page with **+**
- **Remove** a page with the trash icon
- **Reorder** pages by dragging them
- **Download** the result as one PDF; each image becomes a page

## Limitations

- Password-protected PDFs are not supported
- Bookmarks are lost, and form fields may stop being editable

## Structure

```
css/            theme, base and component styles
js/store.js     app state
js/actions/     add files, export PDF
js/components/  UI
js/utils/       helpers
vendor/         pdf-lib and pdf.js
```

Scripts are plain `<script>` files, not ES modules, because browsers block modules on `file://` pages. Add new ones to `index.html` before `js/app.js`.
