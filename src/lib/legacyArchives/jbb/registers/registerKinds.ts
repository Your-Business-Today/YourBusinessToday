import { archiveHref } from '../jbbArchiveSite';

/** What one company register calls its fields: one register pattern, labelled per kind because the kinds differ in what expires. */
export type RegisterKind = {
	key: string;
	keptKind: string;
	label: string;
	counterparty: string;
	reference: string;
	keyDate: string;
	secondaryDate: string;
};

/** The four registers in the portal's order (jewel-portal `jpms/Features/Registers/RegisterKindLabels.cs`), by the kind number the export kept. */
export const registerKinds: RegisterKind[] = [
	{ key: 'insurances', keptKind: '0', label: 'Insurances', counterparty: 'Insurer', reference: 'Policy no.', keyDate: 'Renewal', secondaryDate: 'Other date' },
	{ key: 'subscriptions', keptKind: '1', label: 'Subscriptions', counterparty: 'Provider', reference: 'Account', keyDate: 'Next renewal', secondaryDate: 'Cancel notice by' },
	{ key: 'vans', keptKind: '2', label: 'Vans', counterparty: 'Driver', reference: 'Registration', keyDate: 'MOT due', secondaryDate: 'Tax due' },
	{ key: 'trade-accounts', keptKind: '3', label: 'Trade accounts', counterparty: 'Merchant', reference: 'Account no.', keyDate: 'Review date', secondaryDate: 'Other date' }
];

const kindQuery = 'kind';
const [firstKind] = registerKinds;

/** The register an address asks for, Insurances when it names none. */
export function registerKindAskedFor(url: URL): RegisterKind {
	const named = url.searchParams.get(kindQuery);
	return registerKinds.find(({ key }) => key === named) ?? firstKind;
}

/** The switch across the four registers, each with the address that opens it. */
export function registerTabsOf(counts: Map<string, number>) {
	return registerKinds.map(({ key, keptKind, label }) => ({
		key,
		label,
		count: counts.get(keptKind) ?? 0,
		href: key === firstKind.key ? archiveHref('/registers') : archiveHref(`/registers?${kindQuery}=${key}`)
	}));
}
