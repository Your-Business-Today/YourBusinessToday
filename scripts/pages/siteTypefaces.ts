import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { BrowserContext, Route } from 'playwright';

type Typeface = { family: string; file: string; weights: number[] };

/** The typefaces `src/app.html` asks Google for, kept here as files so every machine draws the pages in the site's own letters. */
const typefacesOfTheSite: Typeface[] = [
	{ family: 'Libre Franklin', file: 'libre-franklin', weights: [400, 500, 600, 700] },
	{ family: 'IBM Plex Mono', file: 'ibm-plex-mono', weights: [400, 500] }
];

const whereTheSiteAsksForThem = 'https://fonts.googleapis.com/**';

/** The site's request for its typefaces is answered from this machine, so nothing leaves it and no machine's own fonts decide a verdict. */
export async function drawInTheSitesTypefaces(context: BrowserContext): Promise<void> {
	const stylesheet = typefacesOfTheSite.flatMap(facesOf).join('\n');
	await context.route(whereTheSiteAsksForThem, (route: Route) => route.fulfill({ status: 200, contentType: 'text/css', body: stylesheet }));
}

function facesOf({ family, file, weights }: Typeface): string[] {
	return weights.map((weight) => faceOf(family, weight, `${file}-latin-${weight}-normal.woff2`));
}

function faceOf(family: string, weight: number, fileName: string): string {
	const path = fileURLToPath(new URL(`./typefaces/${fileName}`, import.meta.url));
	const letters = readFileSync(path).toString('base64');
	return `@font-face { font-family: '${family}'; font-style: normal; font-weight: ${weight}; src: url(data:font/woff2;base64,${letters}) format('woff2'); }`;
}
