import type { KeptRow } from '../financials/financialsExport';

const loginMark = '@';
const nameBreak = /[\s@]+/;
const localPartBreak = /[._-]+/;

/** Who a stamp names, as the portal named staff on a line: a login's first name from the directory, else from its address; any other stamp as it was kept. */
export type StaffNames = (stamp: string) => string;

/** The staff names the export's directory gives, so a stamp reads as the person's first name. */
export function staffNamesOf(directoryUsers: KeptRow[]): StaffNames {
	const firstNames = new Map<string, string>();
	for (const user of directoryUsers) {
		const { Email = '', DisplayName = '' } = user;
		const firstName = firstWordOf(DisplayName, nameBreak);
		const login = Email.toLowerCase();
		const isNamedLogin = login !== '' && firstName !== '';
		if (isNamedLogin) firstNames.set(login, firstName);
	}
	return (stamp) => nameOf(stamp, firstNames);
}

function nameOf(stamp: string, firstNames: Map<string, string>): string {
	if (!stamp.includes(loginMark)) return stamp;
	const directoryName = firstNames.get(stamp.toLowerCase());
	if (directoryName !== undefined) return directoryName;
	const [localPart = ''] = stamp.split(loginMark);
	const firstWord = firstWordOf(localPart, localPartBreak);
	return firstWord.charAt(0).toUpperCase() + firstWord.slice(1);
}

function firstWordOf(text: string, wordBreak: RegExp): string {
	const [firstWord = ''] = text.trim().split(wordBreak);
	return firstWord;
}
