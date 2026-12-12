import { build } from 'vite';

const readingModule = 'src/lib/tests/pageChecks/seen/readPageAsSeen.ts';
const nameInThePage = 'pageCheck';

/** The reading of a page, as one script a browser can run: it answers the page as seen. */
export async function bundleReadingScript(): Promise<string> {
	const library = { entry: readingModule, formats: ['iife' as const], name: nameInThePage };
	const built = await build({ configFile: false, logLevel: 'silent', build: { write: false, minify: false, lib: library } });
	const [bundle] = [built].flat();
	if (!('output' in bundle)) throw new Error('The reading of a page could not be bundled for the browser.');
	const [script] = bundle.output;
	return `${script.code}\n${nameInThePage}.readPageAsSeen()`;
}
