import { describe, expect, it } from 'vitest';
import { teamWorkFilterChips } from './teamWorkFilterChips';
import { activeJobs, everyJob as noFilter, nobodyAssigned } from '$lib/data/teamWorkFilter';
import { projectStandings, type ProjectStanding } from '$lib/data/projectStanding';
import { departments } from '$lib/data/department';
import { taskStatuses } from '$lib/data/taskStatus';
import type { TeamWorkItem } from '$lib/data/organisationTeamWork';

const people = [
	{ id: 'james', name: 'James' },
	{ id: 'jeremy', name: 'Jeremy' },
	{ id: 'nigel', name: 'Nigel' }
];

function jobOf(id: string, productName: string, assigneeIds: string[], productStanding: ProjectStanding = projectStandings.active): TeamWorkItem {
	const area = departments.administration;
	const status = taskStatuses.backlog;
	const people = { assigneeIds, nextActionIds: assigneeIds };
	return { id, title: id, area, status, dueDate: null, productId: productName, productName, productStanding, ...people, href: `/${id}` };
}

const passport = jobOf('passport', 'LifeCV', ['nigel'], projectStandings.onHold);
const tabJobs = [jobOf('insurance', 'YBT', ['james']), jobOf('stripe', 'YBT', ['jeremy']), jobOf('listing', 'Carp Mania', []), passport];
const everyJob = [...tabJobs, jobOf('pitch', 'Brain', ['jeremy'])];
const source = { tabJobs, everyJob, people, viewerId: 'james' };

const summaryOf = (groupIndex: number, filter = noFilter) =>
	teamWorkFilterChips(source, filter)[groupIndex].chips.map(({ label, count, isSelected }) => [label, count, isSelected]);

describe('teamWorkFilterChips', () => {
	it('offers me first, then whoever has a job, then nobody, each counting the tab’s jobs', () => {
		expect(summaryOf(1)).toEqual([
			['My move', 1, false],
			['Jeremy', 1, false],
			['Nigel', 1, false],
			['Nobody', 1, false]
		]);
	});

	it('offers every product with a job, by name, counting only what the other filters let through', () => {
		const filter = { ...noFilter, assignedTo: nobodyAssigned };
		expect(summaryOf(2, filter)).toEqual([
			['Brain', 0, false],
			['Carp Mania', 1, false],
			['LifeCV', 0, false],
			['YBT', 0, false]
		]);
	});

	it('marks the chosen chip, and pressing it again lets every job through', () => {
		const filter = { ...noFilter, status: taskStatuses.backlog };
		const [, , , statuses] = teamWorkFilterChips(source, filter);
		const notStarted = statuses.chips[0];
		expect([notStarted.label, notStarted.isSelected, notStarted.nextFilter]).toEqual(['Not started', true, noFilter]);
	});
});

describe('teamWorkFilterChips, by how the products stand', () => {
	it('offers active, on hold and closed first, and only the people and products of the jobs standing as asked', () => {
		const [standings, people, products] = teamWorkFilterChips(source, activeJobs);
		const summary = standings.chips.map(({ label, count, isSelected }) => [label, count, isSelected]);
		expect(summary).toEqual([
			['Active', 3, true],
			['On hold', 1, false],
			['Closed', 0, false]
		]);
		expect(people.chips.map(({ label }) => label)).not.toContain('Nigel');
		expect(products.chips.map(({ label }) => label)).toEqual(['Brain', 'Carp Mania', 'YBT']);
	});

	it('lets every product through when Active is pressed again, and lets go of the product picked', () => {
		const [standings] = teamWorkFilterChips(source, { ...activeJobs, productId: 'YBT' });
		expect(standings.chips[0].nextFilter).toEqual(noFilter);
	});
});
