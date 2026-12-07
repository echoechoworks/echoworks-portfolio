import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { watch } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import cssnano from 'cssnano';

const root = fileURLToPath(new URL('../', import.meta.url));
const pages = ['index', 'about', 'projects', 'project'];
const input = '@tailwind base;\n@tailwind components;\n@tailwind utilities;';

async function build() {
  await mkdir(resolve(root, 'public/assets/css'), { recursive: true });
  for (const page of pages) {
    const config = JSON.parse(await readFile(resolve(root, `config/tailwind/${page}.json`), 'utf8'));
    // Include shared navigation/footer and dynamically inserted project content.
    config.content = [
      resolve(root, `public/${page}.html`),
      resolve(root, 'public/index.html'),
      resolve(root, 'public/footer.html'),
      resolve(root, 'src/app.ts'),
    ];
    const output = resolve(root, `public/assets/css/tailwind-${page}.css`);
    const result = await postcss([tailwindcss(config), cssnano()]).process(input, {
      from: undefined, to: output, map: false,
    });
    await writeFile(output, result.css);
    console.log(`Built ${page}: ${Math.round(Buffer.byteLength(result.css) / 1024)} KB CSS`);
  }
}

if (!process.argv.includes('--skip-initial')) await build();
if (process.argv.includes('--watch')) {
  let timer;
  let pending = Promise.resolve();
  const rebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      pending = pending.then(build).catch(error => console.error(error));
    }, 150);
  };
  for (const directory of ['public', 'src', 'config/tailwind']) {
    watch(resolve(root, directory), { recursive: true }, (_event, file) => {
      if (file && /\.(html|ts|json)$/.test(file)) rebuild();
    });
  }
  console.log('Watching templates, app code and Tailwind settings.');
}
