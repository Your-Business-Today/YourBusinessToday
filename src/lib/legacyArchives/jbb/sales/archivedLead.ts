import type { BadgeTone } from '$lib/components/site/badgeTones';
import { archiveHref } from '../jbbArchiveSite';
import { isOpenStage, stageMeaningOf, stageNameOf, stageToneOf } from './leadStageWords';
import { prospectKindNameOf, sourceNameOf } from './leadWords';

/** One lead as the portal's Leads table kept it, in the words its pages showed. */
export type ArchivedLead = {
	leadId: string;
	reference: string;
	href: string;
	name: string;
	contactName: string;
	contactEmail: string;
	contactPhone: string;
	companyName: string;
	prospectKindName: string;
	propertyAddress: string;
	postcode: string;
	summary: string;
	notes: string;
	foundBy: string;
	strategyId: string;
	stage: string;
	stageName: string;
	stageMeaning: string;
	stageTone: BadgeTone;
	isOpen: boolean;
	stageChangedAt: string;
	estimatedValue: string;
	ownerEmail: string;
	ownerName: string;
	capturedAt: string;
	projectId: string;
	lostReason: string;
};

const referenceDigits = 4;
const idStemLength = 8;
const noNumber = 0;

/** A lead from its kept row, found by the strategy it names when the export kept that strategy. */
export function archivedLeadOf(fields: Record<string, string>, strategyNames: Map<string, string> = new Map()): ArchivedLead {
	const leadId = fields.LeadId ?? '';
	const strategyId = fields.StrategyId ?? '';
	const ownerEmail = fields.OwnerEmail ?? '';
	return {
		leadId,
		reference: leadReferenceOf(fields),
		href: leadHrefOf(leadId),
		...prospectOf(fields),
		summary: fields.Summary ?? '',
		notes: fields.Notes ?? '',
		foundBy: strategyNames.get(strategyId) ?? sourceNameOf(fields.Source ?? ''),
		strategyId,
		...stageOf(fields.Stage ?? ''),
		stageChangedAt: fields.StageChangedAt ?? '',
		estimatedValue: fields.EstimatedValue ?? '',
		ownerEmail,
		ownerName: ownerEmail.split('@')[0],
		capturedAt: fields.CapturedAt ?? '',
		projectId: fields.ProjectId ?? '',
		lostReason: fields.LostReason ?? ''
	};
}

function prospectOf(fields: Record<string, string>) {
	const contactName = fields.ContactName ?? '';
	const companyName = fields.CompanyName ?? '';
	return {
		name: contactName.trim() === '' ? companyName : contactName,
		contactName,
		contactEmail: fields.ContactEmail ?? '',
		contactPhone: fields.ContactPhone ?? '',
		companyName,
		prospectKindName: prospectKindNameOf(fields.ProspectKind ?? ''),
		propertyAddress: fields.SiteAddress ?? '',
		postcode: fields.Postcode ?? ''
	};
}

function stageOf(stage: string) {
	return { stage, stageName: stageNameOf(stage), stageMeaning: stageMeaningOf(stage), stageTone: stageToneOf(stage), isOpen: isOpenStage(stage) };
}

/** The archive's address of a lead's page. */
export const leadHrefOf = (leadId: string): string => archiveHref(`/sales/leads/${leadId}`);

function leadReferenceOf(fields: Record<string, string>): string {
	const number = Number(fields.Number ?? '');
	const numberedReference = `LD-${String(number).padStart(referenceDigits, '0')}`;
	if (number > noNumber) return numberedReference;
	const keptReference = (fields.Reference ?? '').trim();
	if (keptReference !== '') return keptReference;
	const leadId = fields.LeadId ?? '';
	const idStem = leadId.padEnd(idStemLength, '0').slice(0, idStemLength);
	return `LD-${idStem.toUpperCase()}`;
}
