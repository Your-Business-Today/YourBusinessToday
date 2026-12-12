import { execFileSync } from 'node:child_process';
import { pagesChangedBy } from '$lib/tests/pageChecks/changed/pagesChanged';
import { pagesOfTheSite } from '$lib/tests/pageChecks/changed/pagesOfTheSite';

/** The pages the working folder changes since a commit, or none when no commit is named: then nothing is held to an agreement. */
export function routesChangedSince(baseCommit: string | undefined): string[] {
	if (baseCommit === undefined) return [];
	const committedOrNot = linesOf(['diff', '--name-only', baseCommit]);
	const notYetTracked = linesOf(['ls-files', '--others', '--exclude-standard']);
	return pagesChangedBy([...committedOrNot, ...notYetTracked], pagesOfTheSite());
}

function linesOf(gitArguments: string[]): string[] {
	const output = execFileSync('git', gitArguments, { encoding: 'utf8' });
	return output.split('\n').filter((line) => line !== '');
}
