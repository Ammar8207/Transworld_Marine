// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';

const newsRedirects = {
	name: 'news-redirects',
	hooks: {
		'astro:build:done': async ({ dir }) => {
			await writeFile(
				new URL('_redirects', dir),
				'/news / 302\n/news/ / 302\n/news/* / 302\n',
				'utf8',
			);
		},
	},
};

// https://astro.build/config
export default defineConfig({
	site: 'https://marinesupplies.com',
	integrations: [
		sitemap(),
		newsRedirects,
	],
});
