import { describe, expect, it } from 'vitest';
import { rowsAsked } from './rowsAsked';

const companies = [
	{ id: 'a', name: 'Alder', stage: 'lead', owner_id: null, staff: 4 },
	{ id: 'b', name: 'Brightwater', stage: 'client', owner_id: 'sam', staff: 12 },
	{ id: 'c', name: 'Castle', stage: 'lost', owner_id: 'sam', staff: 40 }
];

function namesAsked(query: string): unknown[] {
	return rowsAsked(companies, new URLSearchParams(query)).map(({ name }) => name);
}

describe('the rows a request asks the stand-in for', () => {
	it('keeps the rows that pass every filter on a plain column', () => {
		expect(namesAsked('stage=in.(lead,lost)&owner_id=not.is.null')).toEqual(['Castle']);
		expect(namesAsked('staff=gte.12&name=ilike.*a*')).toEqual(['Brightwater', 'Castle']);
		expect(namesAsked('owner_id=is.null')).toEqual(['Alder']);
	});

	it('leaves a filter on an embedded table, and one it cannot read, to the made-up rows', () => {
		expect(namesAsked('projects.status=eq.open&or=(stage.eq.lead)&name=fts.alder')).toEqual(['Alder', 'Brightwater', 'Castle']);
	});

	it('answers in the order asked, cut to the limit', () => {
		expect(namesAsked('select=*&order=staff.desc&limit=2')).toEqual(['Castle', 'Brightwater']);
		expect(namesAsked('order=owner_id.asc,name.desc&offset=1')).toEqual(['Castle', 'Brightwater']);
	});
});
