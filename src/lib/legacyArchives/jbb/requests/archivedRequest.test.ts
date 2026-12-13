import { describe, expect, it } from 'vitest';
import { archivedRequestOf, displayNumberOf } from './archivedRequest';

const asAt = '2026-12-02T09:00:00Z';
const madeUpRequest = (fields: Record<string, string>) => ({
	RequestId: 'mu-request',
	ProjectId: 'mu-project',
	Kind: '0',
	Number: '12',
	Reference: 'RFI-007',
	Title: 'Made-up lintel query',
	Status: '1',
	RaisedAt: '2026-11-01T10:00:00Z',
	IssuedAt: '2026-11-02T10:00:00Z',
	ResponseDue: '2026-11-09T00:00:00Z',
	RespondedAt: '',
	ClosedAt: '',
	MergedIntoRequestId: '',
	ImpliesVariation: 'false',
	CriticalPath: 'false',
	...fields
});

describe('an archived request', () => {
	it('numbers itself as the portal did, and only when it was numbered', () => {
		expect(displayNumberOf('12')).toBe('REQ-0012');
		expect(displayNumberOf('0')).toBe('');
		expect(displayNumberOf('')).toBe('');
	});

	it('leads with its official reference, and with its number when it is a general request', () => {
		expect(archivedRequestOf(madeUpRequest({}), asAt).reference).toBe('RFI-007');
		expect(archivedRequestOf(madeUpRequest({ Kind: '7' }), asAt).reference).toBe('REQ-0012');
		expect(archivedRequestOf(madeUpRequest({ Reference: ' ' }), asAt).reference).toBe('REQ-0012');
	});

	it('counts its days outstanding from issue to the export, and is overdue past its response date', () => {
		const request = archivedRequestOf(madeUpRequest({}), asAt);
		expect(request.issuedOn).toBe('2026-11-02T10:00:00Z');
		expect(request.daysOutstanding).toBe(30);
		expect(request.isOverdue).toBe(true);
	});

	it('takes a week from issue as the due date when none was set', () => {
		const request = archivedRequestOf(madeUpRequest({ IssuedAt: '2026-11-28T10:00:00Z', ResponseDue: '' }), asAt);
		expect(request.isOverdue).toBe(false);
	});

	it('stops counting when it closed, is never overdue once closed, and counts nothing with no close date', () => {
		const closed = archivedRequestOf(madeUpRequest({ Status: '4', ClosedAt: '2026-11-12T10:00:00Z' }), asAt);
		expect(closed.daysOutstanding).toBe(10);
		expect(closed.isOverdue).toBe(false);
		expect(closed.statusName).toBe('Closed');
		expect(archivedRequestOf(madeUpRequest({ Status: '4' }), asAt).daysOutstanding).toBeNull();
	});

	it('is not overdue once answered, and reads its flags as kept', () => {
		const request = archivedRequestOf(
			madeUpRequest({ RespondedAt: '2026-11-20T10:00:00Z', MergedIntoRequestId: 'other', CriticalPath: 'true', ImpliesVariation: 'true' }),
			asAt
		);
		expect(request.isOverdue).toBe(false);
		expect(request.isMerged).toBe(true);
		expect(request.isCriticalPath).toBe(true);
		expect(request.impliesVariation).toBe(true);
	});
});
