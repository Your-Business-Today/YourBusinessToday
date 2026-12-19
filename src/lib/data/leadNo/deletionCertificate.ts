import { formatBritishDate } from '$lib/data/britishDate';
import { describeLeadMaterial, type LeadMaterialCounts } from './leadMaterial';
import { describeHowNoCame } from './leadNoWords';
import { leadNoDays } from './leadNoRules';
import type { LeadNo } from './leadNoStanding';

/** What the certificate of deletion is drafted from: who, why, what it held and the day of deletion. */
export type CertificateDraft = { clientName: string; leadNo: LeadNo; counts: LeadMaterialCounts; deletedOn: string };

const noMaterial = 'Nothing of its own was held: no brain, map, file or answers.';

/** The certificate of deletion the first terms promise, as a person reads it before pressing Delete. */
export function draftDeletionCertificate({ clientName, leadNo, counts, deletedOn }: CertificateDraft): string {
	const held = describeLeadMaterial(counts);
	const whatWent = held.length === 0 ? noMaterial : `Deleted: ${held.join('; ')}.`;
	return [
		`Certificate of deletion: ${clientName}`,
		`${clientName} ${describeHowNoCame(leadNo)}. Under "If you do not go ahead" in Your Business Today's first terms, everything we read from its systems and built from it, and what we kept about it before it accepted, is deleted within ${leadNoDays.toDeleteAfterNo} days.`,
		whatWent,
		`Deleted on ${formatBritishDate(deletedOn)}, due by ${formatBritishDate(leadNo.deleteBy)}, by a person at Your Business Today, who read this certificate first. Copies in routine backups go when they expire, and the first terms cover them until then.`
	].join('\n\n');
}
