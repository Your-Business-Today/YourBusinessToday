import { describe, expect, it } from 'vitest';
import { describeProspectApproval, mayApproveProspects, prospectApprovalRefusal } from './prospectApproval';

const james = { id: 'account-james', name: 'James Beadle', email: 'james@example.com' };

describe('mayApproveProspects', () => {
	it('leaves the move open while the organisation names no approver', () => {
		expect(mayApproveProspects([], 'account-nigel')).toBe(true);
	});

	it('keeps the move to the approvers once one is named', () => {
		expect(mayApproveProspects([james.id], james.id)).toBe(true);
		expect(mayApproveProspects([james.id], 'account-nigel')).toBe(false);
	});
});

describe('prospectApprovalRefusal', () => {
	it('names who can approve', () => {
		expect(prospectApprovalRefusal(['James Beadle'])).toContain('only James Beadle can give that approval');
	});
});

describe('describeProspectApproval', () => {
	it('says who approved the lead to serve and on which day', () => {
		const approval = { approverId: james.id, approvedAt: '2026-12-01T13:00:00Z' };
		expect(describeProspectApproval(approval, [james])).toBe('Approved to serve by James Beadle on 1 Dec 2026');
	});
});
