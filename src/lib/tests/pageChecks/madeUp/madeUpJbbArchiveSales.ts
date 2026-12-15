import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;
const owner = 'sales@made-up.example';

/** The made-up strategy the strategy page opens. */
export const madeUpStrategyId = 'mu-strategy-1';

const madeUpStrategy = (strategyId: string, name: string, more: Record<string, string>) => ({
	StrategyId: strategyId,
	Name: name,
	Brief: '',
	Audience: '0',
	TargetArea: '',
	Hypothesis: '',
	Evidence: '',
	Channel: '0',
	Proposition: '',
	ApproachPlan: '',
	PlanGeneratedAt: '',
	Status: '0',
	OwnerEmail: owner,
	CreatedAt: keptDate('2026-09-06'),
	UpdatedAt: keptDate('2026-09-06'),
	ResearchStatus: '0',
	ResearchRequestedAt: '',
	ResearchCompletedAt: '',
	ResearchError: '',
	ResearchFindings: '',
	...more
});

const madeUpLead = (leadId: string, number: string, contactName: string, stage: string, estimatedValue: string) => ({
	LeadId: leadId,
	Reference: '',
	Number: number,
	ContactName: contactName,
	CompanyName: '',
	SiteAddress: 'Made-up 12 Old Hill',
	Postcode: 'ZZ1 1ZZ',
	Summary: 'Made-up kitchen extension',
	EstimatedValue: estimatedValue,
	Stage: stage,
	StrategyId: madeUpStrategyId,
	CapturedAt: keptDate(`2026-10-0${number}`)
});

/** Made-up strategies, leads and marketing records; never rows of a real export. */
export const madeUpSalesTables: MadeUpExport = {
	SalesStrategies: [
		madeUpStrategy(madeUpStrategyId, 'Made-up homeowners about to move', {
			Status: '1',
			TargetArea: 'Made-up Chislehurst',
			Hypothesis: 'Made-up prices are about to rise here.',
			ApproachPlan: 'Made-up letter in week one, then a call.',
			ResearchStatus: '3',
			ResearchCompletedAt: keptDate('2026-09-08'),
			ResearchFindings: 'Made-up findings with their sources.'
		}),
		madeUpStrategy('mu-strategy-2', 'Made-up architects', { Audience: '1', Channel: '1', Brief: 'Made-up brief for architects.' })
	],
	Leads: [madeUpLead('mu-lead-1', '1', 'Made-up Julia', '4', '85000'), madeUpLead('mu-lead-2', '2', 'Made-up Sam', '5', '40000')],
	MarketingTags: [
		{ MarketingTagId: 'mu-tag-1', ProjectId: alderRowId, Kind: '0', ContentId: 'mu-update-1', TaggedByEmail: owner, TaggedAt: keptDate('2026-10-10') },
		{ MarketingTagId: 'mu-tag-2', ProjectId: alderRowId, Kind: '2', ContentId: 'mu-task-1', TaggedByEmail: owner, TaggedAt: keptDate('2026-10-11') }
	],
	ProgressUpdates: [{ ProgressUpdateId: 'mu-update-1', ProjectId: alderRowId, Title: 'Made-up roof on', WorkDate: keptDate('2026-10-09'), CreatedAt: keptDate('2026-10-09') }],
	ProgrammeTasks: [{ ProgrammeTaskId: 'mu-task-1', ProjectId: alderRowId, Title: 'Made-up first fix', ProgressPercent: '100', PlannedEnd: keptDate('2026-10-20') }],
	MarketingMailshots: [
		{ MailshotId: 'mu-mailshot-1', Status: '1', Subject: 'Made-up news from site', Body: 'Made-up body', DraftedByEmail: owner, DraftedAt: keptDate('2026-10-12'), ApprovedByEmail: 'director@made-up.example', SentAt: keptDate('2026-10-13'), RecipientCount: '42', FailedCount: '1' }
	],
	MarketingMailshotContents: [{ MailshotContentId: 'mu-mailshot-content-1', MailshotId: 'mu-mailshot-1', MarketingTagId: 'mu-tag-1', ProjectName: 'Alder Row', Kind: '0', Title: 'Made-up roof on' }],
	MarketingBrochures: [
		{ BrochureId: 'mu-brochure-1', ProjectId: alderRowId, Status: '1', Title: 'Made-up Alder Row case study', Story: 'Made-up story of the build.', DraftedByEmail: owner, DraftedAt: keptDate('2026-10-14'), ApprovedByEmail: 'director@made-up.example', ApprovedAt: keptDate('2026-10-15') }
	],
	MarketingBrochureContents: []
};

/** A made-up export of Alder Row with two sales strategies, two leads, two tagged pieces of content, a sent mailshot and a brochure. */
export function jbbArchiveSalesHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpSalesTables }, []);
}
