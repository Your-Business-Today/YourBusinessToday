import { clientStageLabels, parseClientStage } from '$lib/data/clientLifecycle';
import { companyPagePath } from '$lib/data/salesRegisters';

/** What the search box takes: enough letters to mean something, and no more than a name runs to. */
export const searchWordLimits = { fewest: 2, most: 100 } as const;

export const searchWordsRefusal = `Search for ${searchWordLimits.fewest} to ${searchWordLimits.most} characters: a company's name or number, or a person's name.`;

export function validateSearchWords(words: string): string | null {
	const isFitting = words.length >= searchWordLimits.fewest && words.length <= searchWordLimits.most;
	return isFitting ? null : searchWordsRefusal;
}

export const foundKinds = { company: 'company', pipelineFirm: 'pipeline_firm', person: 'person' } as const;

/** One row as the database finds it: a lead or client by id with its stage, a Pipeline firm by number with its address, a person by id with their headline. */
export type FoundRow = { kind: string; recordId: string; name: string; detail: string };

/** One result as the page lists it: what it is, where it sits in the journey, and the page that opens it. */
export type FoundRecord = { key: string; name: string; standing: string; detail: string; href: string };

const pipelineStanding = 'On the Pipeline';
const personStanding = 'Person';

function foundCompany(row: FoundRow): FoundRecord {
	const stage = parseClientStage(row.detail);
	return { key: `company:${row.recordId}`, name: row.name, standing: clientStageLabels[stage], detail: '', href: companyPagePath({ id: row.recordId, stage }) };
}

function foundPipelineFirm(row: FoundRow): FoundRecord {
	return { key: `firm:${row.recordId}`, name: row.name, standing: pipelineStanding, detail: `${row.recordId} · ${row.detail}`, href: `/clients/picked/${row.recordId}` };
}

function foundPerson(row: FoundRow): FoundRecord {
	return { key: `person:${row.recordId}`, name: row.name, standing: personStanding, detail: row.detail, href: `/people/${row.recordId}` };
}

const readers: Record<string, (row: FoundRow) => FoundRecord> = {
	[foundKinds.company]: foundCompany,
	[foundKinds.pipelineFirm]: foundPipelineFirm,
	[foundKinds.person]: foundPerson
};

/** The results in the order found, each opening its own record; a kind this build does not know is left out. */
export function foundRecordsOf(rows: FoundRow[]): FoundRecord[] {
	return rows.flatMap((row) => {
		const read = readers[row.kind];
		return read === undefined ? [] : [read(row)];
	});
}

export const companiesHouseParameter = 'look';
export const companiesHouseAsked = 'companies-house';

/** The address that searches for the words, and the one that also looks on Companies House. */
export function searchHref(words: string, shouldLookOnCompaniesHouse = false): string {
	const query = new URLSearchParams({ q: words });
	if (shouldLookOnCompaniesHouse) query.set(companiesHouseParameter, companiesHouseAsked);
	return `/clients/search?${query}`;
}
