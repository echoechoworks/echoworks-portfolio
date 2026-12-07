# Valdemar Løv — local portfolio mockup

Run with Node.js 24 or newer:

```sh
node src/server.ts
```

Open http://localhost:3000. The project gallery is at /projects.
Run `npm ci` once to install the CSS build tools. `npm run dev` builds the CSS,
watches templates and application code for style changes, and starts the server
in watch mode. `npm run build:css` rebuilds the styles once.

The server and browser interactions are written in TypeScript. Node strips the types when serving the browser script. Generated CSS is committed, so `node src/server.ts` also works without installing build dependencies.

Tailwind 3.4.17 is compiled ahead of time, with each page's existing settings in
`config/tailwind/`. Generated files in `public/assets/css/` replace the browser
compiler; do not edit those files manually. The build scans shared navigation,
the footer, and `src/app.ts` as well as each template so dynamically displayed
content is styled. Google Fonts and remote media still require an internet
connection. Original draft folders are unchanged.

The carousel, gallery filters, grid/list view, navigation, and project preview dialogs work. Showreel and detailed case content are placeholders. About and contact copy is draft content to confirm before publishing.
