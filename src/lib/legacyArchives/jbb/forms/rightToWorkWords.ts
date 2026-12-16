import { keptDateOf } from '../requests/requestReadings';
import type { ArchivedRightToWorkCheck } from './archivedRightToWorkCheck';

const referenceWithheld = 'reference kept, not shown';

/** The route line: how the check was done, with the IDSP's name, and a note where a share code or report reference was kept. */
export function routeLineOf(check: ArchivedRightToWorkCheck): string {
	const provider = check.idspProvider === '' ? '' : `(${check.idspProvider})`;
	const reference = check.hasReference ? referenceWithheld : '';
	return [check.route, provider, reference].filter((part) => part !== '').join(' ');
}

/** The line under the route, "3 Mar 2026 by Jo Ash, in person, entered 5 Mar 2026", as the register wrote it. */
export function checkLineOf(check: ArchivedRightToWorkCheck): string {
	const checkedBy = check.checkedByName === '' ? '' : ` by ${check.checkedByName}`;
	const entered = check.recordedOn === '' || check.recordedOn === check.checkedOn ? '' : `, entered ${keptDateOf(check.recordedOn)}`;
	return `${keptDateOf(check.checkedOn)}${checkedBy}, ${check.seenVia.toLowerCase()}${entered}`;
}
