import type { RenewalHolder, RenewalKind } from './renewalEntryRules';
import type { RenewalStanding } from './renewalStanding';

/** What is typed for a row, checked against its columns; the owner is still the words given for them. */
export type RenewalEntryDraft = {
	kind: RenewalKind;
	title: string;
	holder: RenewalHolder;
	supplierName: string;
	expiresOn: string;
	owner: string;
	documentId: string | null;
};

/** One row of the register as it is kept. */
export type RenewalEntry = {
	id: string;
	kind: RenewalKind;
	title: string;
	holder: RenewalHolder;
	supplierName: string;
	expiresOn: string;
	ownerAccountId: string | null;
	documentId: string | null;
	renewsId: string | null;
	isCleared: boolean;
};

/** A row as the register shows it: with its owner's name, its document's title and where it stands today. */
export type RegisterRow = RenewalEntry & { ownerName: string; documentTitle: string; standing: RenewalStanding };

/** Someone or something a row can name, as a choice on the form. */
export type RegisterChoice = { id: string; label: string };
