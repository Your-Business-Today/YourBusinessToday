import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { describeRecordApprovers } from './describeRecordApprovers';
import { recordApproverListOf } from './recordApproverList';
import { approverRoles, choosableRecordKinds } from './recordApprovers';

const people = { nobody: [], manager: ['Ann Lee', 'Bob Day'], director: [] };

describe('who approves each kind of record', () => {
	it('names nobody for an unchosen kind, and a director for the pay run always', () => {
		const approvers = recordApproverListOf({ invoice: 'manager', bill: 'nobody' }, people);
		expect(describeRecordApprovers('Harbour Ltd', approvers)).toBe(
			[
				'Who approves each kind of record at Harbour Ltd:',
				'- Invoices: A manager of the organisation (Ann Lee, Bob Day).',
				'- Bills: Nobody: no approval needed.',
				'- Pay runs: A director of the organisation, always (Nobody holds that role yet, so none can be approved until someone does).'
			].join('\n')
		);
	});
});

describe('0338 holds the same lists as the door', () => {
	const migration = readFileSync('migrations/0338_books_record_approvers.sql', 'utf8');
	const quoted = (words: readonly string[]) => words.map((word) => `'${word}'`).join(', ');

	it('allows the same kinds and roles', () => {
		expect(migration).toContain(`record_kind in (${quoted(choosableRecordKinds)})`);
		expect(migration).toContain(`approver_role in (${quoted(approverRoles)})`);
	});
});
