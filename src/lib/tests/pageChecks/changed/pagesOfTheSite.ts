import { existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { importsOfFile } from './importsOfFile';

/** One page of the site: its route as its folder names it, and every source file that goes into drawing it. */
export type SitePage = { route: string; files: Set<string> };

const routesFolder = 'src/routes';
const pageFile = '+page.svelte';
const filesBesideThePage = ['+page.ts', '+page.server.ts'];

/** Every page under the routes folder, each with the files its own view reaches and the loads that sit beside it. */
export function pagesOfTheSite(): SitePage[] {
	const everyFile = readdirSync(routesFolder, { recursive: true, encoding: 'utf8' });
	const pageFiles = everyFile.filter((file) => file.endsWith(pageFile)).map((file) => join(routesFolder, file));
	return pageFiles.map((path) => ({ route: routeOf(path), files: filesOfPage(path) }));
}

function routeOf(pagePath: string): string {
	const folder = dirname(pagePath).slice(routesFolder.length);
	return folder === '' ? '/' : folder;
}

function filesOfPage(pagePath: string): Set<string> {
	const folder = dirname(pagePath);
	const beside = filesBesideThePage.map((file) => join(folder, file)).filter((path) => existsSync(path));
	return new Set([...reachedFrom(pagePath), ...beside]);
}

function reachedFrom(startingPath: string): Set<string> {
	const reached = new Set<string>([startingPath]);
	const waiting = [startingPath];
	for (let path = waiting.pop(); path !== undefined; path = waiting.pop()) {
		const fresh = importsOfFile(path).filter((imported) => !reached.has(imported));
		fresh.forEach((imported) => reached.add(imported));
		waiting.push(...fresh);
	}
	return reached;
}
