import { renewalHolderLabels, renewalKindLabels } from '$lib/data/renewalsRegister/renewalEntryRules';
import type { RenewalEntry } from '$lib/data/renewalsRegister/renewalEntry';

export const registerTitle = 'Renewals register';
export const registerPanelTitle = 'Everything that expires';
export const noRegisterRowsMessage = 'Nothing on the register yet: add the insurance, accreditations, memberships, vehicle tax and MOT and software subscriptions that lapse.';
export const addEntryTitle = 'Add to the register';
export const changeEntryTitle = 'Change a row';
export const entryAdded = 'Added to the register.';
export const entryChanged = 'Changed on the register.';
export const registerKeepingRule = 'Whoever owns a row keeps it up to date. Your Business Today renews nothing and raises no task for it.';

export function registerIntroduction(organisationName: string): string {
	return `Everything ${organisationName} and its suppliers hold that expires, with who owns keeping each up to date. ${registerKeepingRule}`;
}

/** Whose a row is, in words: ours, or the supplier it names. */
export function whoseWords(entry: Pick<RenewalEntry, 'holder' | 'supplierName'>): string {
	if (entry.supplierName === '') return renewalHolderLabels[entry.holder];
	return entry.supplierName;
}

export function kindWords(entry: Pick<RenewalEntry, 'kind'>): string {
	return renewalKindLabels[entry.kind];
}

export const renewEntryTitle = 'Renew';
export const entryRenewed = 'Renewed: the new row replaces the old one, which waits to be cleared.';
export const outOfDateTitle = 'Out of date';
export const noOutOfDateMessage = 'Nothing out of date: every row is current or expiring, and none is renewed or expired.';
export const clearLabel = 'Clear the ticked rows';
export const expiringSoonTitle = 'Renewals expiring in the next 30 days';

export function outOfDateIntroduction(count: number): string {
	return `${count} rows renewed by a later row or expired with no renewal. Clearing takes them off the register; nothing is deleted, and they stay in the organisation's export.`;
}

export function entriesClearedWords(count: number): string {
	return `Cleared ${count} rows from the register.`;
}
