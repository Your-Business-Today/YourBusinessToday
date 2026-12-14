import { describe, expect, it } from 'vitest';
import { archivedRequestOf, type ArchivedRequest } from './archivedRequest';
import { RequestRegisters, registerSummaryOf, registerTabsOf, requestsOfRegister } from './requestRegister';
import { inRegisterOrder } from './requestRegisterOrder';
import { matchesSearch, searchNoteOf } from './requestSearch';
import { StatusViews, requestsInView, statusViewAskedFor, viewHrefOf } from './requestStatusViews';

const asAt = '2026-12-02T09:00:00Z';
const madeUp = (requestId: string, reference: string, fields: Record<string, string> = {}): ArchivedRequest =>
	archivedRequestOf(
		{ RequestId: requestId, ProjectId: 'mu-project', Kind: '0', Number: '1', Reference: reference, Title: `Made-up ${requestId}`, Status: '1', IssuedAt: '2026-11-01T10:00:00Z', ResponseDue: '2026-11-08T00:00:00Z', ...fields },
		asAt
	);

describe('a project request register', () => {
	it('orders references by prefix and then by number, leaving the unreferenced last', () => {
		const ordered = inRegisterOrder([madeUp('c', 'RFI-10'), madeUp('d', ''), madeUp('a', 'RFI-2'), madeUp('b', 'nod-1')]);
		expect(ordered.map((request) => request.requestId)).toEqual(['b', 'a', 'c', 'd']);
	});

	it('splits RFIs from older requests and sums them up under the heading', () => {
		const requests = [madeUp('a', 'RFI-1'), madeUp('b', 'RFI-2', { Status: '4', ClosedAt: '2026-11-03T10:00:00Z' }), madeUp('c', '', { Kind: '7' })];
		expect(requestsOfRegister(requests, RequestRegisters.general).map((request) => request.requestId)).toEqual(['c']);
		expect(registerSummaryOf(requests)).toBe('2 RFIs · 1 overdue · 1 legacy request');
		expect(registerTabsOf('mu-project', requests).map((tab) => tab.count)).toEqual([2, 1]);
	});

	it('searches every word in any case, and counts what another status hides', () => {
		const requests = [madeUp('a', 'RFI-1', { Description: 'Steel BEAM over kitchen' }), madeUp('b', 'RFI-2', { DrawingRef: 'beam-04', Status: '4' })];
		expect(matchesSearch(requests[0], 'beam kitchen')).toBe(true);
		expect(matchesSearch(requests[1], 'beam kitchen')).toBe(false);
		const view = requestsInView(requests, StatusViews.active, 'beam');
		expect(view.shown.map((request) => request.requestId)).toEqual(['a']);
		expect(view.counts).toEqual({ active: 1, closed: 1, all: 2 });
		expect(searchNoteOf('beam', view.matchCount, view.hiddenCount)).toContain('1 match for “beam”');
		expect(searchNoteOf('beam', view.matchCount, view.hiddenCount)).toContain('1 more under another status');
	});

	it('reads its view from the address, Active by default, and keeps the search in each link', () => {
		expect(statusViewAskedFor(new URL('https://example.test/?status=closed'))).toBe(StatusViews.closed);
		expect(statusViewAskedFor(new URL('https://example.test/?status=other'))).toBe(StatusViews.active);
		expect(viewHrefOf('/register', StatusViews.all, 'beam')).toBe('/register?status=all&search=beam');
	});
});
