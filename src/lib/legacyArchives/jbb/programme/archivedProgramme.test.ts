import { describe, expect, it } from 'vitest';
import { archivedProgrammeOf, type ProgrammeRows } from './archivedProgramme';
import { BannerTones } from './programmeBanner';
import { barStyleOf, monthMarksOf, rulerSpanning } from './programmeRuler';

const keptMoment = (day: string) => `${day}T00:00:00.0000000+00:00`;
const task = (id: string, title: string, start: string, end: string, progress = '0') => ({
	ProgrammeTaskId: id,
	ProjectId: 'p',
	Title: title,
	PlannedStart: keptMoment(start),
	PlannedEnd: keptMoment(end),
	ProgressPercent: progress
});
const baselined = (id: string, start: string, end: string) => ({
	ProgrammeBaselineId: 'b2',
	ProgrammeTaskId: id,
	Title: id,
	PlannedStart: keptMoment(start),
	PlannedEnd: keptMoment(end)
});

const rows: ProgrammeRows = {
	tasks: [task('roof', 'Roofing', '2026-03-02', '2026-03-20', '40'), task('scaffold', 'Scaffolding', '2026-01-05', '2026-01-16', '100')],
	links: [{ ProgrammeTaskLinkId: 'l', ProjectId: 'p', PredecessorTaskId: 'scaffold', SuccessorTaskId: 'roof', LagDays: '2' }],
	baselines: [
		{ ProgrammeBaselineId: 'b1', ProjectId: 'p', Label: 'First', TakenAt: '2026-01-01T09:00:00+00:00' },
		{ ProgrammeBaselineId: 'b2', ProjectId: 'p', Label: 'Contract', TakenAt: '2026-02-01T09:00:00+00:00' }
	],
	baselineTasks: [baselined('roof', '2026-03-02', '2026-03-13'), baselined('scaffold', '2026-01-05', '2026-01-16')],
	costCentres: [{ ProgrammeTaskId: 'roof', CostCode: 'RF-01' }],
	variationEffects: [{ VariationOrderId: 'v1', ProgrammeTaskId: 'roof', DelayDays: '5' }],
	variations: [
		{ VariationOrderQuoteId: 'v1', ProjectId: 'p', Number: '3', Title: 'Extra rooflight', Status: '1', CostCode: 'rf-01', IssuedAt: '2026-02-10T10:00:00+00:00' },
		{ VariationOrderQuoteId: 'v2', ProjectId: 'p', Number: '1', Title: 'Dropped', Status: '3', CostCode: 'RF-01' },
		{ VariationOrderQuoteId: 'v3', ProjectId: 'p', Number: '2', Title: 'Unpriced', Status: '0', CreatedAt: '2026-02-05T10:00:00+00:00' }
	],
	requests: [{ RequestId: 'e1', ProjectId: 'p', Kind: '6', Status: '1', Title: 'More time', Reference: 'EOT-01', RaisedAt: '2026-03-01T09:00:00+00:00', EotDaysClaimed: '14', EotDaysGranted: '7' }],
	lads: []
};

describe('the archived programme', () => {
	const programme = archivedProgrammeOf(rows, '2026-03-10T12:00:00+00:00');
	const { taskRows, banner, variationRows, extensionRows, baselines } = programme;
	const titleOf = ({ task }: (typeof taskRows)[number]) => task.title;

	it('lists the tasks earliest start first, each with what it follows', () => {
		expect(taskRows.map(titleOf)).toEqual(['Scaffolding', 'Roofing']);
		expect(taskRows[1].dependencies).toEqual(['after Scaffolding +2d']);
	});

	it('measures the programme against the latest baseline and says completion moved', () => {
		const [, roof] = taskRows;
		expect(roof.slipDays).toBe(7);
		expect(roof.baselined).toMatchObject({ plannedEnd: '2026-03-13' });
		expect(banner).toMatchObject({ tone: BannerTones.slipped, delayLines: ['Roofing — end moved 13 Mar → 20 Mar 2026 (+7 d) · drives completion'] });
		expect(banner?.headline).toContain('Completion has moved 7 day(s) against baseline “Contract”');
		expect(banner?.footnote).toContain('No Notice of Delay has been raised since this baseline');
	});

	it('places every variation but a rejected one, lowest number first, against the tasks its cost centres map to', () => {
		const [unpriced, rooflight] = variationRows;
		expect(variationRows.map(({ variation }) => variation.displayNumber)).toEqual(['V2', 'V3']);
		expect(rooflight.landsOn.map((landed) => landed.title)).toEqual(['Roofing']);
		expect(rooflight.pushes[0]).toMatchObject({ start: '2026-03-20', end: '2026-03-25', isFirm: false });
		expect(unpriced.marker).toBe('2026-02-05');
		expect(taskRows[1].pushes.map((push) => push.displayNumber)).toEqual(['V3']);
	});

	it('hangs each Extension of Time on the baselined completion, the days claimed dashed and the days granted inside', () => {
		expect(extensionRows[0]).toMatchObject({ from: '2026-03-13', claimedTo: '2026-03-27', grantedTo: '2026-03-20' });
	});

	it('lists the baselines newest first, the newest the yardstick', () => {
		expect(baselines.map((baseline) => baseline.label)).toEqual(['Contract', 'First']);
	});
});

describe('the Gantt ruler', () => {
	const ruler = rulerSpanning(['2026-01-04', '2026-02-27'], '2026-02-01T00:00:00Z');

	it('spans the days drawn with three days either side and marks each month', () => {
		expect(ruler.start.slice(0, 10)).toBe('2026-01-01');
		expect(monthMarksOf(ruler).map((mark) => mark.label)).toEqual(['Feb 26', 'Mar 26']);
	});

	it('places a bar by its share of the span', () => {
		expect(barStyleOf(ruler, '2026-01-01', '2026-01-07')).toBe('left:0%;width:10%');
	});
});

describe('a programme with no baseline', () => {
	it('asks for a baseline once it has tasks, and says nothing with none', () => {
		const unbaselined = { ...rows, baselines: [], baselineTasks: [] };
		const withTasks = archivedProgrammeOf(unbaselined, '2026-03-10');
		const withNone = archivedProgrammeOf({ ...unbaselined, tasks: [] }, '2026-03-10');
		expect(withTasks.banner).toMatchObject({ tone: BannerTones.unmeasured });
		expect(withNone.banner).toBeNull();
	});
});
