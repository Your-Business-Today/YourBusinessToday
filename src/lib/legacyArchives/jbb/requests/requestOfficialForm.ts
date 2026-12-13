import { keptTextOf } from './requestReadings';
import type { ArchivedRequest } from './archivedRequest';

/** One itemised query on the request's official form, as its table showed it. */
export type OfficialFormItem = { position: string; drawingRef: string; memberOrArea: string; query: string; response: string };

/** A written section of the official form, under its heading. */
export type OfficialFormSection = { heading: string; text: string };

const sectionColumns = [
	{ heading: 'Basis of queries', column: 'BasisOfQueries' },
	{ heading: 'Response / action required', column: 'ResponseActionRequired' },
	{ heading: 'Impact if not received by the required date', column: 'ImpactIfLate' }
] as const;

/** The official form's itemised queries, a dash where a cell was left blank. */
export function officialFormItemsOf(items: Record<string, string>[]): OfficialFormItem[] {
	return items.map((item) => ({
		position: keptTextOf(item.Position),
		drawingRef: keptTextOf(item.DrawingRef),
		memberOrArea: keptTextOf(item.MemberArea),
		query: keptTextOf(item.Query),
		response: keptTextOf(item.Response)
	}));
}

/** The form's written sections that hold anything. */
export function officialFormSectionsOf(request: ArchivedRequest): OfficialFormSection[] {
	const sections = sectionColumns.map(({ heading, column }) => ({ heading, text: (request.fields[column] ?? '').trim() }));
	return sections.filter((section) => section.text !== '');
}
