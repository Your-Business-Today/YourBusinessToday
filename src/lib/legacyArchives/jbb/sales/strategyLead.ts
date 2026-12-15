import type { BadgeTone } from '$lib/components/site/badgeTones';
import { archiveHref } from '../jbbArchiveSite';
import { leadStageNameOf, leadStageToneOf } from './salesWords';

/** One lead a strategy found, as the strategy page's leads table showed it. */
export type StrategyLead = {
	leadId: string;
	reference: string;
	headline: string;
	summary: string;
	propertyAddress: string;
	postcode: string;
	stageName: string;
	stageTone: BadgeTone;
	estimatedValue: string;
	capturedAt: string;
	href: string;
};

const referenceDigits = 4;
const shortIdLength = 8;

/** A lead from its kept row, named by its contact, else its company, as the portal named it. */
export function strategyLeadOf(fields: Record<string, string>): StrategyLead {
	const leadId = fields.LeadId ?? '';
	const contactName = (fields.ContactName ?? '').trim();
	return {
		leadId,
		reference: leadReferenceOf(fields),
		headline: contactName === '' ? (fields.CompanyName ?? '') : contactName,
		summary: (fields.Summary ?? '').trim(),
		propertyAddress: (fields.SiteAddress ?? '').trim(),
		postcode: (fields.Postcode ?? '').trim(),
		stageName: leadStageNameOf(fields.Stage ?? ''),
		stageTone: leadStageToneOf(fields.Stage ?? ''),
		estimatedValue: fields.EstimatedValue ?? '',
		capturedAt: fields.CapturedAt ?? '',
		href: archiveHref(`/sales/leads/${leadId}`)
	};
}

/** The leads newest captured first, as the strategy page listed them. */
export function newestCapturedFirst(leads: StrategyLead[]): StrategyLead[] {
	return [...leads].sort((first, second) => second.capturedAt.localeCompare(first.capturedAt));
}

/** A lead's reference as the portal showed it: LD- and its number, else its old reference, else its id's start. */
export function leadReferenceOf(fields: Record<string, string>): string {
	const number = Number(fields.Number ?? '');
	const isNumbered = number > 0;
	const numberedReference = `LD-${String(number).padStart(referenceDigits, '0')}`;
	if (isNumbered) return numberedReference;
	const reference = (fields.Reference ?? '').trim();
	const hasOldReference = reference !== '';
	if (hasOldReference) return reference;
	const shortId = (fields.LeadId ?? '').padEnd(shortIdLength, '0').slice(0, shortIdLength);
	return `LD-${shortId.toUpperCase()}`;
}
