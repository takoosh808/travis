# Travis — Project portfolio

A responsive static portfolio with four featured projects, more below, category filters, and accessible project detail dialogs. Built with vanilla JavaScript, CSS, and Vite. Project descriptions draw on the Markdown documents in this repository and the supplied project summaries. Status labels distinguish prototypes, requirements, and roadmap features. Featured carousel screenshots are in `public/projects/`, named by project id.

## Local development

Requires Node.js 22.12+ (Node.js 24 recommended).

```sh
npm ci
npm run dev
```

## Production and free hosting

```sh
npm run build
```

Deploy the generated `dist` folder to a static host. For Netlify, import this GitHub repository, use `npm run build` as the build command and `dist` as the publish directory. No backend or environment secrets are needed. Relative asset paths also support hosting under a subdirectory.

## Editing

Project content is in `src/projects.js`; homepage content is in `index.html`; visual styling is in `src/style.css`. The logo (also the favicon) is `public/logo.svg`; brand colors are the variables at the top of `src/style.css`. The six original project Markdown documents are preserved as supplied.
