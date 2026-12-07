import { enhancedImages } from '@sveltejs/enhanced-img';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import svgImporter from '@poppanator/sveltekit-svg';
import type { UserConfig } from 'vite';

const svgImporterOptions = {
	type: 'src',
	svgoOptions: {
		multipass: true,
		plugins: [
			{
				name: 'preset-default',

				// remove all svgo plugins included in 'preset-default',
				// to make sure the svg is not modified in any;
				// reference: https://svgo.dev/docs/plugins/

				params: {
					overrides: {
						removeDoctype: false,
						removeXMLProcInst: false,
						removeComments: false,
						removeMetadata: false,
						removeEditorsNSData: false,
						cleanupAttrs: false,
						mergeStyles: false,
						inlineStyles: false,
						minifyStyles: false,
						cleanupIds: false,
						removeUselessDefs: false,
						cleanupNumericValues: false,
						convertColors: false,
						removeUnknownsAndDefaults: false,
						removeNonInheritableGroupAttrs: false,
						removeUselessStrokeAndFill: false,
						cleanupEnableBackground: false,
						removeHiddenElems: false,
						removeEmptyText: false,
						convertShapeToPath: false,
						convertEllipseToCircle: false,
						moveElemsAttrsToGroup: false,
						moveGroupAttrsToElems: false,
						collapseGroups: false,
						convertPathData: false,
						convertTransform: false,
						removeEmptyAttrs: false,
						removeEmptyContainers: false,
						removeUnusedNS: false,
						mergePaths: false,
						sortAttrs: false,
						sortDefsChildren: false,
						removeDesc: false
					}
				}
			},
			// no longer in preset-default since svgo v4; opt in explicitly
			'removeViewBox',
			'removeTitle',
			{
				name: 'convertStyleToAttrs',
				params: {
					keepImportant: true
				}
			},
			// remove fill and stroke; we want to control those from a parent element, using stroke-none, stroke-current, etc;
			// it's important to have this plugin after convertStyleToAttrs
			{
				name: 'removeAttrs',
				params: {
					attrs: [
						'*:fill',
						'*:stroke',
						'svg:width',
						'svg:height',
						'svg:enable-background',
						'svg:viewBox',
						'*:title'
					]
				}
			}
		]
	}
};

export default defineConfig({
	clearScreen: false,
	plugins: [
		enhancedImages(),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) => filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
				experimental: { async: true }
			},
			adapter: adapter(),
			experimental: { remoteFunctions: true }
		}),
		svgImporter(svgImporterOptions)
	],

	server: {
		host: '0.0.0.0',
		port: Number(process.env.VITE_PORT || 5174),
		strictPort: true,
		// cors: {
		// 	origin: false
		// }
	},

	build: {
		sourcemap: false,
		minify: false,
	}
});
