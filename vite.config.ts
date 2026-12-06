import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';

import { sveltePreprocess } from 'svelte-preprocess';
import { defineConfig } from 'vite';

export default defineConfig({
	build: {
		target: "esnext",
		minify: false,
	},
	esbuild: {
		supported: {
			'top-level-await': true
		},
	},
	css: {
		preprocessorOptions: {
			sass: {
				quietDeps: true,
			},
			scss: {
				quietDeps: true,
			},
		},
		
	},
	plugins: [
		sveltekit({
			preprocess: [
				/* doublespace.js */ {
					markup({content, filename}) {
						if( filename?.match(/\/routes\/.*?\+.*?\.svelte/) && content.match(/<section>/) ){
							content = content.replaceAll('.  ','.&nbsp; ');
							content = content.replaceAll('!  ','!&nbsp; ');
							content = content.replaceAll('?  ','?&nbsp; ');
							content = content.replaceAll('—','<span class="emdash">—</span>');
							return { code: content }
						}
					}
				},
			
				/* svelte-preprocess */
				sveltePreprocess({
					scss: {
						includePaths: ["src/globalstyle"],
					}
				})
			],
			compilerOptions : {
			
			},
			adapter: adapter({
				pages:  'build',
				assets: 'build',
				precompress: false,
				strict: true
			}),
		})
	],
	resolve: {
		tsconfigPaths: true
	}
});
