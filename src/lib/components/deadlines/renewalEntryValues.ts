import type { RenewalEntry } from '$lib/data/renewalsRegister/renewalEntry';

/** What the register's form starts with: a row's fields as the inputs hold them. */
export type RenewalEntryValues = { kind: string; title: string; holder: string; supplierName: string; expiresOn: string; owner: string; documentId: string };

export const emptyEntryValues: RenewalEntryValues = { kind: 'insurance', title: '', holder: 'ours', supplierName: '', expiresOn: '', owner: '', documentId: '' };

export function valuesOfEntry(entry: RenewalEntry): RenewalEntryValues {
	const { kind, title, holder, supplierName, expiresOn } = entry;
	return { kind, title, holder, supplierName, expiresOn, owner: entry.ownerAccountId ?? '', documentId: entry.documentId ?? '' };
}
