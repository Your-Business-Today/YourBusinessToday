export const errorsTitle = 'Errors';

export const nothingReported = "Nothing has been reported. Errors appear here once the project's system reports them with its key.";

export const reportingKeyTitle = 'Reporting key';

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
