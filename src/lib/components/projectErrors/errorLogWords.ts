import type { ProjectError } from '$lib/data/projectErrors/projectError';

export const errorsTitle = 'Errors';

export const nothingReported = "Nothing has been reported. Errors appear here once the project's system reports them with its key.";

export const reportingKeyTitle = 'Reporting key';

export const howReportsArrive = 'The project’s system reports each error to YBT with this project’s reporting key, and each one lands in the log above.';

export const whereReportsGo = 'It sends each report here, with the key as a bearer token:';

export const keyShownOnce = 'Copy this key into the system’s settings now: it is shown once, and only its fingerprint is kept.';

export const onlyOwnerMakesKey = 'Only the owner of the project can make its reporting key.';

export function keyStanding(keyMadeAt: string | null, madeOn: string): string {
	if (keyMadeAt === null) return 'No key yet: the project’s system cannot report until one is made.';
	return `A key was made on ${madeOn}. Making a new one stops the old one working.`;
}

export function makeKeyLabel(keyMadeAt: string | null): string {
	return keyMadeAt === null ? 'Make a key' : 'Make a new key';
}

export const resolveLabel = 'Mark resolved';

const noRelease = 'no release given';
const noRole = 'no role given';

/** The release and signed-in role the latest report of an error gave, in a line. */
export function latestReportWords(error: Pick<ProjectError, 'release' | 'signedInRole'>): string {
	const release = error.release === '' ? noRelease : `Release ${error.release}`;
	const role = error.signedInRole === '' ? noRole : `signed in as ${error.signedInRole}`;
	return `${release} · ${role}`;
}
