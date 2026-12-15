import type { KeptRow } from '../../financials/financialsExport';

const lettersAndDigits = /[\p{L}\p{N}]/gu;
const shortestNameToContain = 6;

/** A name reduced to its lower-case letters and digits, as the allocation page compared them. */
export function normalisedOf(value: string): string {
	return (value.toLowerCase().match(lettersAndDigits) ?? []).join('');
}

/** The project a bill's Xero Sites tracking means: its mapped site, else its name, else a name of six or more that contains or is contained. */
export function suggestedProjectOf(xeroSite: string, projects: KeptRow[]): string | null {
	const site = normalisedOf(xeroSite);
	if (site === '') return null;
	const mapped = projects.find((project) => isNamed(project.XeroSiteName) && normalisedOf(project.XeroSiteName) === site);
	if (mapped !== undefined) return mapped.ProjectId ?? null;
	const named = projects.filter((project) => isNamed(project.Name));
	const same = named.find((project) => normalisedOf(project.Name) === site);
	if (same !== undefined) return same.ProjectId ?? null;
	const overlapping = named.find((project) => overlaps(normalisedOf(project.Name), site));
	return overlapping?.ProjectId ?? null;
}

function isNamed(value: string | undefined): boolean {
	return (value ?? '').trim() !== '';
}

function overlaps(name: string, site: string): boolean {
	if (name.length < shortestNameToContain) return false;
	return site.includes(name) || name.includes(site);
}
