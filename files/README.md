# Adding a project link

To add a project to the portfolio, edit the **Projects and case studies** section in the root `index.html`. Copy this card into the `<div class="project-grid">` and replace the example title, description, and URL:

```html
<article class="project-card">
  <div class="project-header">
    <span class="tag">Project type</span>
    <span class="dot"></span>
  </div>
  <h3>Project name</h3>
  <p>A short description of the project.</p>
  <a href="https://example.com/your-project" target="_blank" rel="noreferrer">
    Open project →
  </a>
</article>
```

If the project is a file, place it in this `files/` folder and use a relative URL such as `files/my-project.pdf` in the link's `href`.
