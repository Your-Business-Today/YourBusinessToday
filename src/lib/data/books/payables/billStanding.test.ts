import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { billDecisions, longestHoldingReason, type BillDecisionRecord } from './billDecisions';
import { billStandingOf, isClearedToPay, isWaitingOnApprover } from './billStanding';
import { describeBillStanding } from './describeBillStanding';

const billNow = 'a'.repeat(64);
const billBefore = 'b'.repeat(64);
const decided = { reason: '', approverRole: 'director', decidedByName: 'Ann Lee', decidedAt: '2026-12-11T10:00:00Z' } as const;
const approvedNow: BillDecisionRecord = { ...decided, decision: 'approved', billFingerprint: billNow };
const approvedBefore: BillDecisionRecord = { ...decided, decision: 'approved', billFingerprint: billBefore };
const held: BillDecisionRecord = { ...decided, decision: 'held', reason: 'The hours are wrong.', billFingerprint: billNow };
const evidence = { role: 'director', latest: null, fingerprint: billNow } as const;

describe('where a bill stands with its approver', () => {
	it('needs none while the organisation names nobody for bills', () => {
		const standing = billStandingOf({ ...evidence, role: 'nobody' });
		expect(isClearedToPay(standing)).toBe(true);
		expect(describeBillStanding(standing)).toBe('Needs no approval.');
	});

	it('waits until the approver approves it, and is cleared to pay once they have', () => {
		expect(isWaitingOnApprover(billStandingOf(evidence))).toBe(true);
		expect(isClearedToPay(billStandingOf({ ...evidence, latest: approvedNow }))).toBe(true);
	});

	it('waits again once the bill has changed since it was approved', () => {
		expect(isClearedToPay(billStandingOf({ ...evidence, latest: approvedBefore }))).toBe(false);
	});

	it('stays held with its reason until it is approved', () => {
		const standing = billStandingOf({ ...evidence, latest: held });
		expect(isClearedToPay(standing)).toBe(false);
		expect(isWaitingOnApprover(standing)).toBe(true);
		expect(describeBillStanding(standing)).toMatch(/^Held by Ann Lee on .*: The hours are wrong\.$/);
	});
});

describe('0342 holds the same lists and limits as the door', () => {
	const migration = readFileSync('migrations/0342_books_bill_decisions.sql', 'utf8');
	const quoted = billDecisions.map((word) => `'${word}'`).join(', ');

	it('allows the same decisions, and the same longest reason', () => {
		expect(migration).toContain(`decision in (${quoted})`);
		expect(migration).toContain(`char_length(reason) <= ${longestHoldingReason}`);
	});
});
