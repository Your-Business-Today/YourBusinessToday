import { describe, expect, it } from 'vitest';
import { archivedProjectOf, inWorkOrder } from './archivedProject';
import { valuationDueStanding } from './valuationDue';
import { utcDay } from './utcDays';

const madeUp = (name: string, stage: string, reference = 'MU-1') =>
	archivedProjectOf({ ProjectId: name, Name: name, Stage: stage, Reference: reference, Organisation: '0' });
const exportedOn = '2026-12-10T09:00:00Z';

describe('an archived project', () => {
	it('reads its stage and entity in the portal words', () => {
		const project = madeUp('Alder Lodge', '4');
		expect(project.stageName).toBe('Live Delivery');
		expect(project.entity).toBe('JBB');
		expect(project.isFinished).toBe(false);
		expect(madeUp('Birch', '9').isFinished).toBe(true);
	});

	it('lists live work first, then defects, leads and finished jobs, each A to Z', () => {
		const projects = [madeUp('Zed', '7'), madeUp('Yew', '0'), madeUp('Oak', '6'), madeUp('Elm', '8'), madeUp('Ash', '4')];
		expect(inWorkOrder(projects).map(({ name }) => name)).toEqual(['Ash', 'Elm', 'Oak', 'Yew', 'Zed']);
	});
});

describe('where the next valuation stood on the day of the export', () => {
	it('reads overdue, due soon and in hand against the export day', () => {
		const live = madeUp('Ash', '4');
		expect(valuationDueStanding(live, utcDay(2026, 11, 1), exportedOn)).toBe('overdue');
		expect(valuationDueStanding(live, utcDay(2026, 11, 15), exportedOn)).toBe('dueSoon');
		expect(valuationDueStanding(live, utcDay(2027, 0, 15), exportedOn)).toBe('inHand');
	});

	it('never reads a finished or held job as overdue, and says when no date was set', () => {
		expect(valuationDueStanding(madeUp('Zed', '7'), utcDay(2026, 1, 1), exportedOn)).toBe('finished');
		expect(valuationDueStanding(madeUp('Elm', '8'), utcDay(2026, 1, 1), exportedOn)).toBe('onHold');
		expect(valuationDueStanding(madeUp('Ash', '4'), null, exportedOn)).toBe('notSet');
	});
});
