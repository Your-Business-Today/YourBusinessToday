import type { PickedFirmDirector } from '../pickedProspects/pickedFirmDirector';

/** One Google search a person can open from a firm's card, in a new tab. */
export type GoogleSearch = { label: string; href: string };

type FirmToSearch = { name: string; companyNumber: string; people: PickedFirmDirector[] };

const googleSearchAddress = 'https://www.google.com/search?q=';
const legalEnding = /[\s,]+(limited|ltd\.?|plc|llp|\(uk\)|uk)$/i;

function searchFor(label: string, query: string): GoogleSearch {
	return { label, href: `${googleSearchAddress}${encodeURIComponent(query)}` };
}

function titleCased(words: string): string {
	return words.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (whole, before: string, letter: string) => `${before}${letter.toUpperCase()}`);
}

/** The firm's name as people search it: its legal ending dropped, in title case. */
export function searchedFirmName(registeredName: string): string {
	let name = registeredName.trim();
	while (legalEnding.test(name)) name = name.replace(legalEnding, '');
	return titleCased(name);
}

/** A director as Companies House files them, "SURNAME, Forenames", turned the way round people say it. */
export function spokenOfficerName(filedName: string): string {
	const filed = filedName.trim();
	const [surname, forenames] = filed.split(',').map((part) => part.trim());
	const hasForenames = Boolean(forenames);
	const spoken = hasForenames ? `${forenames} ${surname}` : filed;
	return titleCased(spoken);
}

/** The searches a person reaches for on a firm: the firm, its number, its news, jobs and social pages, and each director with the firm. */
export function googleSearchesOf({ name, companyNumber, people }: FirmToSearch): GoogleSearch[] {
	const firm = `"${searchedFirmName(name)}"`;
	const directors = people.map(({ name: filedName }) => {
		const person = spokenOfficerName(filedName);
		return searchFor(person, `"${person}" ${firm}`);
	});
	return [
		searchFor('The firm', firm),
		searchFor('With its company number', `${firm} ${companyNumber}`),
		searchFor('In the news', `${firm} news`),
		searchFor('Jobs it is hiring for', `${firm} jobs`),
		searchFor('On X', `site:x.com ${firm}`),
		searchFor('On LinkedIn', `site:linkedin.com ${firm}`),
		...directors
	];
}
