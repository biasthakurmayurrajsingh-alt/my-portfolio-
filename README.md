# Mayur Raj Singh Biasthakur · Portfolio

A static React portfolio covering enterprise agentic AI, retrieval-augmented generation, applied machine learning, and production engineering. Profile, case studies, skills, and experience are maintained in `src/portfolio.js`.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/my-portfolio-/`. If Vite prints a different port, use that port. For a production preview:

```sh
npm run lint
npm run build
npm run preview
```

Open `http://localhost:4173/my-portfolio-/`. The deployment artifact is `dist/`.

## Publish to GitHub Pages

1. Create or open the public `my-portfolio-` repository under `biasthakurmayurrajsingh-alt`. Initialize it with a README if it is new so it has a `main` branch.
2. Copy the source files into a branch in the repository, including `.github/workflows/pages.yml`. Commit and push the branch, then open a pull request to `main` for review.
3. After reviewing the site and approving publication, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. Repository administrator access is required to change the Pages source.
4. Merge the pull request into `main`. If the changes are already on `main`, open **Actions → Deploy portfolio to GitHub Pages → Run workflow** and select `main`. Approve the `github-pages` deployment if the repository has an environment protection rule that requires it.
5. Wait for the workflow to show a successful deployment and open its deployment URL. The expected address is `https://biasthakurmayurrajsingh-alt.github.io/my-portfolio-/`.

If the repository name changes, update the Vite base path in `vite.config.js`. If the public URL changes, update the canonical and Open Graph URLs in `index.html` as well.
