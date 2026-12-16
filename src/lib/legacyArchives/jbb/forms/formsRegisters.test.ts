import { describe, expect, it } from 'vitest';
import { rightToWorkCheckOf } from './archivedRightToWorkCheck';
import { archivedTrainingRecordOf, byExpiry, chaseTextOf, trainingStandingOf } from './archivedTrainingRecord';
import { archivedWorkstationActionOf, inQueueOrder } from './archivedWorkstationAction';
import { expiryOf, needsALookOf, outcomeOf } from './rightToWorkStanding';
import { gapsIn, isLate } from './rightToWorkRules';
import { routeLineOf } from './rightToWorkWords';
import { madeUpFormRegisterTables } from '$lib/tests/pageChecks/madeUp/madeUpJbbArchiveFormsRegisters';

const asAtDay = '2026-12-10';
const checks = madeUpFormRegisterTables.RightToWorkChecks.map(rightToWorkCheckOf);
const [sam, alex, kit] = checks;
const records = madeUpFormRegisterTables.TrainingRecords.map(archivedTrainingRecordOf);

describe('the archived right to work register', () => {
	it('reads each outcome as the register did', () => {
		expect(checks.map((check) => outcomeOf(check).label)).toEqual(['Cleared', 'Not finished', 'Do not start']);
	});

	it('names what is missing, and nothing for a do-not-start', () => {
		expect(gapsIn(alex)).toEqual(['no checker named', 'evidence not filed']);
		expect(gapsIn(kit)).toEqual([]);
	});

	it('marks an employee checked after their first day as late', () => {
		expect(checks.map(isLate)).toEqual([true, false, false]);
	});

	it('counts the days left on time-limited permission', () => {
		expect(expiryOf(sam, asAtDay)).toEqual({ label: '20 Jan 2027 · 41d left', tone: 'warning' });
		expect(expiryOf(alex, asAtDay).label).toBe('No time limit');
	});

	it('never shows the share code itself', () => {
		expect(routeLineOf(sam)).toBe('Share code (Home Office online) reference kept, not shown');
		expect(JSON.stringify(sam)).not.toContain('MADE-UP-SHARE-CODE');
		expect(JSON.stringify(sam)).not.toContain('MADE-UP-DOC-0001');
	});

	it('sums up what needs a look among the people still engaged', () => {
		expect(needsALookOf(checks, asAtDay)).toBe('1 check not finished · 1 expiring or expired · 1 late check');
	});
});

describe('the archived training register', () => {
	it('reads each certificate as it stood when the export was built, soonest expiry first', () => {
		const inOrder = [...records].sort(byExpiry);
		expect(inOrder.map((record) => trainingStandingOf(record, asAtDay).label)).toEqual(['Expired', 'Expiring soon', 'Ended', 'Valid']);
	});

	it('says how often the renewal was asked for', () => {
		expect(records.map(chaseTextOf)).toEqual(['2× · 25 Nov 2026', '—', '—', '—']);
	});
});

describe('the archived workstation actions', () => {
	it('lists the open actions first', () => {
		const actions = madeUpFormRegisterTables.WorkstationActions.map(archivedWorkstationActionOf).reverse().sort(inQueueOrder);
		expect(actions.map(({ action, standing }) => [action, standing.label])).toEqual([
			['Get a footrest', 'Open'],
			['Raise the screen to eye level', 'Fixed']
		]);
	});
});
