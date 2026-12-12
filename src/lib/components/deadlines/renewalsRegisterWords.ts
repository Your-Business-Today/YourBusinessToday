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
