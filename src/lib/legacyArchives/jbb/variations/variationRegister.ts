import { archiveHref } from '../jbbArchiveSite';
import { totalOf } from '../valuations/valuationFigures';
import { numberOf } from '../labour/labourFigures';
import type { ArchivedVariation } from './archivedVariation';
import type { VariationRequest } from './variationRequests';
import { keptPoundsOf } from './variationReadings';
import { openStatuses, statusNameOf, statusesInChipOrder } from './variationWords';

/** A variation as its register's row read it, with the request it came from where it had one. */
export type VariationRow = ArchivedVariation & { request: VariationRequest | null };

const allKey = 'all';
const statusQuery = 'status';

/** The address of a project's variations register in the archive. */
export function registerHrefOf(projectId: string): string {
	return archiveHref(`/projects/${projectId}/variations`);
}

/** A variation's own page in the archive, at the portal's address for it. */
export function variationHrefOf(variation: ArchivedVariation): string {
	return archiveHref(`/projects/${variation.projectId}/variations/${variation.variationId}`);
}

/** The stage the address asks the register to show, every stage when it names none the register has. */
export function statusAskedFor(url: URL): string {
	const asked = url.searchParams.get(statusQuery) ?? '';
	return statusesInChipOrder.includes(asked) ? asked : allKey;
}

/** The status chips, All first, each with how many of the matches it holds and the search kept. */
export function statusChipsOf(registerHref: string, search: string, matches: VariationRow[]) {
	const all = { key: allKey, label: 'All', count: matches.length, href: chipHrefOf(registerHref, allKey, search) };
	const stages = statusesInChipOrder.map((status) => ({
		key: status,
		label: statusNameOf(status),
		count: matches.filter((variation) => variation.status === status).length,
		href: chipHrefOf(registerHref, status, search)
	}));
	return [all, ...stages];
}

/** The variations a chip shows. */
export function inStatus(matches: VariationRow[], status: string): VariationRow[] {
	if (status === allKey) return matches;
	return matches.filter((variation) => variation.status === status);
}

/** The two figures over the register: how many variations, how many open and approved, and the approved value. */
export function registerTilesOf(variations: ArchivedVariation[]) {
	const openCount = variations.filter((variation) => openStatuses.includes(variation.status)).length;
	const approved = variations.filter((variation) => variation.isApproved);
	const approvedValue = totalOf(approved, (variation) => numberOf(variation.approvedValue));
	return [
		{ label: 'Variations', value: String(variations.length), note: `${openCount} open · ${approved.length} approved` },
		{ label: 'Approved value', value: keptPoundsOf(String(approvedValue)), note: '' }
	];
}

function chipHrefOf(registerHref: string, status: string, search: string): string {
	const query = new URLSearchParams();
	if (status !== allKey) query.set(statusQuery, status);
	if (search !== '') query.set('search', search);
	const asked = query.toString();
	return asked === '' ? registerHref : `${registerHref}?${asked}`;
}
