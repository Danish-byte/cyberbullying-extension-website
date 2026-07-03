# Cyberbullying Detection Tool Website

Static product website for the Chrome Extension for Cyberbullying Detection using RoBERTa-BiLSTM.

## Preview locally

From this directory, run:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Free deployment

The website contains only HTML, CSS, JavaScript, images, and a downloadable ZIP. It can be deployed without a build command.

- GitHub Pages: publish this folder from a repository.
- Cloudflare Pages: connect the repository and leave the build command empty.
- Netlify: drag this folder into Netlify Drop or connect the repository.
- Render: connect the repository as a Blueprint or create a Static Site manually.

For Git-based services, set the publish/output directory to this website folder when it is not the repository root.

### Recommended: Render Static Site

1. Put the contents of this folder in a GitHub repository.
2. In Render, select **New > Blueprint** and connect the repository.
3. Render will read `render.yaml` and create the static site.
4. The site will receive a free `onrender.com` address and update after future pushes.
