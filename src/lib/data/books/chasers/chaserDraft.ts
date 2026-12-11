import type { ChaserStatus } from './chaserRules';

/** A chaser as given: the customer, the invoices it covers, where it goes (the customer's email when none), its words and the day to chase again. */
export type ChaserDraftInput = { customerId: string; invoiceIds: string[]; sendTo: string | null; subject: string; body: string; nextChaseOn: string | null };

/** A chaser as kept: where it goes, where it stands, who drafted it and when, and the printed numbers of its invoices. */
export type ChaserDraft = Omit<ChaserDraftInput, 'sendTo'> & {
	id: string;
	sendTo: string;
	status: ChaserStatus;
	draftedByName: string;
	draftedAt: string;
	invoiceNumbers: string[];
};

/** A chaser as the list across customers shows it, with the customer's name. */
export type ListedChaserDraft = ChaserDraft & { customerName: string };
