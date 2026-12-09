import { formatUkDateTime } from '$lib/data/britishDate';
import type { SalesSkillVersion } from './salesSkillVersion';

const firstWordingLine = 'The first wording, as it stood in the code on 9 Dec 2026';

/** Who saved a wording and when, in UK time, as the Skills page and the connector both say it. */
export function savedLineOf(version: SalesSkillVersion | undefined): string {
	if (version === undefined || version.savedByName === null) return firstWordingLine;
	return `Saved by ${version.savedByName}, ${formatUkDateTime(version.savedAt)}`;
}
