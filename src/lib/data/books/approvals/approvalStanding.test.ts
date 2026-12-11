import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { approvableRecordKinds, approvalDecisions, longestSendingBackReason, type ApprovalDecisionRecord } from './approvalDecisions';
import { approvalRefusals, sendingBackReasonRefusal } from './approvalRefusals';
import { approvalStandingOf, isClearedToIssue } from './approvalStanding';
import { describeApprovalStanding } from './describeApprovalStanding';

const draftNow = 'a'.repeat(64);
const draftBefore = 'b'.repeat(64);
const decided = { reason: '', approverRole: 'director', decidedByName: 'Ann Lee', decidedAt: '2026-12-11T10:00:00Z' } as const;
const approvedNow: ApprovalDecisionRecord = { ...decided, decision: 'approved', draftFingerprint: draftNow };
const approvedBefore: ApprovalDecisionRecord = { ...decided, decision: 'approved', draftFingerprint: draftBefore };
const sentBack: ApprovalDecisionRecord = { ...decided, decision: 'sent_back', reason: 'The rate is last year’s.', draftFingerprint: draftNow };
const evidence = { role: 'director', latest: null, fingerprint: draftNow, scheduleApproval: null } as const;

describe('where a draft stands with its approval', () => {
	it('needs none while the organisation names nobody', () => {
		const standing = approvalStandingOf({ ...evidence, role: 'nobody' });
		expect(isClearedToIssue(standing)).toBe(true);
		expect(describeApprovalStanding(standing)).toBe('Needs no approval.');
	});

	it('waits until the approver approves it, and is cleared once they have', () => {
		expect(isClearedToIssue(approvalStandingOf(evidence))).toBe(false);
		expect(isClearedToIssue(approvalStandingOf({ ...evidence, latest: approvedNow }))).toBe(true);
	});

	it('waits again once the draft has changed since it was approved', () => {
		expect(isClearedToIssue(approvalStandingOf({ ...evidence, latest: approvedBefore }))).toBe(false);
	});

	it('is cleared by its billing schedule’s approval, with no second approval', () => {
		const standing = approvalStandingOf({ ...evidence, scheduleApproval: approvedBefore });
		expect(isClearedToIssue(standing)).toBe(true);
		expect(describeApprovalStanding(standing)).toMatch(/^Approved with its billing schedule, by Ann Lee on /);
	});

	it('says why it was sent back while it waits', () => {
		const standing = approvalStandingOf({ ...evidence, latest: sentBack });
		expect(isClearedToIssue(standing)).toBe(false);
		expect(describeApprovalStanding(standing)).toMatch(/^Awaiting approval by a director of the organisation; issuing is refused until then\. Sent back by Ann Lee on .*: The rate is last year’s\.$/);
	});
});

describe('the reason a record is sent back with', () => {
	it('is needed, and no longer than the column holds', () => {
		expect(sendingBackReasonRefusal('  ')).toBe(approvalRefusals.reasonMissing);
		expect(sendingBackReasonRefusal('x'.repeat(longestSendingBackReason + 1))).toBe(approvalRefusals.reasonTooLong);
		expect(sendingBackReasonRefusal('Wrong customer.')).toBeNull();
	});
});

describe('0339 holds the same lists and limits as the door', () => {
	const migration = readFileSync('migrations/0339_books_approval_decisions.sql', 'utf8');
	const quoted = (words: readonly string[]) => words.map((word) => `'${word}'`).join(', ');

	it('allows the same kinds and decisions, and the same longest reason', () => {
		expect(migration).toContain(`record_kind in (${quoted(approvableRecordKinds)})`);
		expect(migration).toContain(`decision in (${quoted(approvalDecisions)})`);
		expect(migration).toContain(`char_length(reason) <= ${longestSendingBackReason}`);
	});
});
