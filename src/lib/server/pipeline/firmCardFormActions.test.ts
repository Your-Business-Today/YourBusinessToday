import { describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { actions as pipelineActions } from '../../../routes/clients/pipeline/+page.server';
import { actions as pickedFirmActions } from '../../../routes/clients/picked/[companyNumber]/+page.server';

vi.mock('$env/static/public', () => ({ PUBLIC_SUPABASE_URL: '', PUBLIC_SUPABASE_PUBLISHABLE_KEY: '' }));

const firmCard = 'src/lib/components/pipeline/FirmCardView.svelte';
const postedAction = /action="\?\/(\w+)"/g;
const importedComponent = /import\s+\w+\s+from\s+'([^']+\.svelte)'/g;
const libraryAlias = '$lib/';

function componentPath(specifier: string, importer: string): string {
	const isInTheLibrary = specifier.startsWith(libraryAlias);
	const libraryPath = specifier.slice(libraryAlias.length);
	const importerFolder = dirname(importer);
	return isInTheLibrary ? join('src/lib', libraryPath) : join(importerFolder, specifier);
}

function actionsPostedBy(component: string, visited = new Set<string>()): Set<string> {
	const posted = new Set<string>();
	const isAlreadyRead = visited.has(component);
	const isMissing = !existsSync(component);
	if (isAlreadyRead || isMissing) return posted;
	visited.add(component);
	const markup = readFileSync(component, 'utf8');
	for (const match of markup.matchAll(postedAction)) posted.add(match[1]);
	for (const match of markup.matchAll(importedComponent)) {
		for (const action of actionsPostedBy(componentPath(match[1], component), visited)) posted.add(action);
	}
	return posted;
}

const cardActions = [...actionsPostedBy(firmCard)];
const pagesShowingTheCard = [
	{ page: 'the Pipeline', actions: pipelineActions },
	{ page: "a picked firm's own page", actions: pickedFirmActions }
];

describe('every form on the firm card has its action on each page that shows the card', () => {
	it('finds the forms the card posts', () => {
		expect(cardActions).toContain('changeAddress');
	});

	for (const { page, actions } of pagesShowingTheCard) {
		it.each(cardActions)(`${page} answers ?/%s`, (action) => {
			expect(Object.keys(actions)).toContain(action);
		});
	}
});
