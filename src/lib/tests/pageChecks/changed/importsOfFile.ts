import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const libraryAlias = '$lib/';
const libraryFolder = 'src/lib/';
const relativeOpening = '.';
const importedFrom = /(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g;
const endingsTried = ['', '.ts', '.svelte', '/index.ts'];
const sourceEndings = ['.ts', '.svelte'];

/** The repository's own source files one file imports: its components and modules, never a package or the framework. */
export function importsOfFile(path: string): string[] {
	const text = readFileSync(path, 'utf8');
	const specifiers = [...text.matchAll(importedFrom)].map(([, specifier]) => specifier);
	return specifiers.flatMap((specifier) => fileNamedBy(path, specifier));
}

function fileNamedBy(importingPath: string, specifier: string): string[] {
	const bare = barePathOf(importingPath, specifier);
	if (bare === null) return [];
	const found = endingsTried.map((ending) => `${bare}${ending}`).find(isSourceFile);
	return found === undefined ? [] : [found];
}

function barePathOf(importingPath: string, specifier: string): string | null {
	if (specifier.startsWith(libraryAlias)) return `${libraryFolder}${specifier.slice(libraryAlias.length)}`;
	if (!specifier.startsWith(relativeOpening)) return null;
	return join(dirname(importingPath), specifier);
}

function isSourceFile(path: string): boolean {
	return sourceEndings.some((ending) => path.endsWith(ending)) && existsSync(path);
}
