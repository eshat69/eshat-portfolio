https://eshat-portfolio.onrender.com/ 

# Eshat Rahman portfolio

A static site: no build step, no server. Files:

- `index.html`   the page and its design
- `content.js`   all your text: skills and every project (edit this one most)
- `images/`      your photo and project interface screenshots
- `render.yaml`  optional Render blueprint

## Edit
1. Open `content.js`. Change any text, or copy a project block to add one.
2. Photo: save it as `images/photo.jpg`.
3. Project screenshot: save it as `images/<id>.png` (ids are listed in `images/README.txt`). It appears on the card and in the popup automatically.
4. About, education, research and contact text live in `index.html`.

You can edit directly on GitHub: open the file, click the pencil icon, then Commit. Render redeploys by itself.

## Host publicly on Render (free)
1. Create a GitHub repository and upload all these files (keep the `images` folder).
2. On render.com choose New, then Static Site, and connect the repository.
3. Build Command: leave empty. Publish Directory: `.`
4. Click Create Static Site. Your public URL looks like `https://eshat-portfolio.onrender.com`.

Every push to `main` updates the live site.
