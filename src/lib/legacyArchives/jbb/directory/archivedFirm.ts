import { archiveHref } from '../jbbArchiveSite';
import { categoryNameOf } from './directoryCategories';

/** One firm of the directory as the portal kept it: who it is, what it does and how it is reached and paid. */
export type ArchivedFirm = {
	firmId: string;
	name: string;
	category: string;
	categoryName: string;
	trades: string[];
	contactName: string;
	contactEmail: string;
	phone: string;
	mobile: string;
	addressLines: string[];
	location: string;
	paymentTermsDays: string;
	cisStatus: string;
	cisVerificationNumber: string;
	cisVerifiedOn: string;
	vatNumber: string;
	website: string;
	isProspect: boolean;
};

const keptTrue = 'true';
const lineBreak = '\n';

/** A firm from its archived row and the trades it was given. */
export function archivedFirmOf(fields: Record<string, string>, trades: string[]): ArchivedFirm {
	const category = fields.Category ?? '';
	return {
		firmId: fields.SubcontractorId ?? '',
		name: fields.CompanyName ?? '',
		category,
		categoryName: categoryNameOf(category),
		trades,
		contactName: fields.ContactName ?? '',
		contactEmail: fields.ContactEmail ?? '',
		phone: fields.ContactPhone ?? '',
		mobile: fields.MobileNumber ?? '',
		addressLines: addressLinesOf(fields),
		location: presentParts([fields.Town, fields.County]).join(', '),
		paymentTermsDays: fields.PaymentTermsDays ?? '',
		cisStatus: fields.CisStatus ?? '',
		cisVerificationNumber: fields.CisVerificationNumber ?? '',
		cisVerifiedOn: (fields.CisVerifiedOn ?? '').slice(0, 10),
		vatNumber: fields.VatNumber ?? '',
		website: fields.Website ?? '',
		isProspect: fields.IsProspect === keptTrue
	};
}

/** The letter block a purchase order printed: street lines, town, county and postcode, blanks dropped. */
function addressLinesOf(fields: Record<string, string>): string[] {
	const parts = [fields.AddressLine, fields.Town, fields.County, fields.Postcode];
	return presentParts(parts.flatMap((part) => (part ?? '').split(lineBreak)));
}

function presentParts(parts: (string | undefined)[]): string[] {
	return parts.map((part) => (part ?? '').trim()).filter((part) => part !== '');
}

/** The header's line under the firm's name: its trades, contact and email, as the portal joined them. */
export function contactLineOf(firm: ArchivedFirm): string {
	const { trades, contactName, contactEmail } = firm;
	return presentParts([trades.join(' · '), contactName, contactEmail]).join(' · ');
}

/** The firm's own page in the archive, at the portal's address. */
export function firmHrefOf(firmId: string): string {
	return archiveHref(`/directory/${encodeURIComponent(firmId)}`);
}
