import { sourceKind } from '$lib/data/sourceKind';
import { deadlinesHolding } from './madeUpDeadlines';
import { madeUpOrganisationId } from './madeUpStaffMember';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const processPartId = '58585858-5858-4858-8858-000000000001';
const sourceId = '58585858-5858-4858-8858-000000000002';

export const madeUpBrainPageIds = {
	quoting: '58585858-5858-4858-8858-000000000011',
	invoicing: '58585858-5858-4858-8858-000000000012',
	oldQuoting: '58585858-5858-4858-8858-000000000013'
} as const;

type MadeUpPage = { id: string; title: string; summary: string; keeping: MadeUpRow };

const inUse = { owner_role: 'Office manager', last_checked_on: '2026-12-01', retired_at: null, folded_into_page_id: null };
const notKeptYet = { owner_role: null, last_checked_on: null, retired_at: null, folded_into_page_id: null };
const foldedIntoQuoting = { ...notKeptYet, retired_at: '2026-12-10T09:00:00Z', folded_into_page_id: madeUpBrainPageIds.quoting };

const pages: MadeUpPage[] = [
	{ id: madeUpBrainPageIds.quoting, title: 'How a quote is written', summary: 'The office prices each job from the rate card.', keeping: inUse },
	{ id: madeUpBrainPageIds.invoicing, title: 'How an invoice is raised', summary: 'An accepted quote becomes the invoice.', keeping: notKeptYet },
	{ id: madeUpBrainPageIds.oldQuoting, title: 'Quoting by spreadsheet', summary: 'How quotes were priced before the rate card.', keeping: foldedIntoQuoting }
];

function pageRow({ id, title, summary, keeping }: MadeUpPage, organisationId: string): MadeUpRow {
	return {
		id,
		organisation_id: organisationId,
		part_id: processPartId,
		parent_page_id: null,
		project_id: null,
		source_id: sourceId,
		kind: 'process',
		slug: title.toLowerCase().replaceAll(' ', '-'),
		title,
		summary,
		body: `${summary} The office manager checks it before it goes out.`,
		facts: {},
		updated_at: '2026-12-01T09:00:00Z',
		...keeping
	};
}

/** The tables of a brain switched on for the organisation: two process pages in use, short enough for its check to list, and one retired into the first. */
export function businessBrainTablesOf(organisationId: string): MadeUpData['tables'] {
	const held = { organisation_id: organisationId };
	const source = { ...held, id: sourceId, title: 'Call with the office manager', origin: 'Notes of the call on 28 November 2026', summary: 'How the office prices and bills a job.', kind: sourceKind.told, filed_at: '2026-11-28T15:00:00Z' };
	return {
		organisation_modules: [{ ...held, module: 'business_brain', is_on: true }],
		business_brains: [held],
		business_brain_parts: [{ ...held, id: processPartId, kind: 'process' }],
		business_brain_sources: [source],
		business_brain_pages: pages.map((page) => pageRow(page, organisationId))
	};
}

/** An organisation with Your Business Brain on, holding two process pages in use and one retired into the first. */
export function businessBrainHolding(): MadeUpData {
	return madeUpTogether(deadlinesHolding({}), { tables: businessBrainTablesOf(madeUpOrganisationId) });
}
