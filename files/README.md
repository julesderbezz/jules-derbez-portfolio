# Adding a downloadable file

Place downloadable files in `files/documents/`. Then edit `files/files.html` and
replace a placeholder link with a relative path, for example:

```html
<a href="documents/my-project.pdf" download>Download</a>
```

Keep the link's visible title and `aria-label` descriptive for accessibility.
