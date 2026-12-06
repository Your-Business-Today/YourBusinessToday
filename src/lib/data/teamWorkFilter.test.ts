import { describe, expect, it } from 'vitest';
import { activeJobs, everyJob, jobsShownBy, nobodyAssigned } from './teamWorkFilter';
import { projectStandings, type ProjectStanding } from './projectStanding';
import { departments } from './department';
import { taskStatuses } from './taskStatus';
import type { TeamWorkItem } from './organisationTeamWork';

const james = 'james';
const jeremy = 'jeremy';

function jobOf(id: string, productId: string, status: TeamWorkItem['status'], assigneeIds: string[]): TeamWorkItem {
	const area = departments.administration;
	const productStanding: ProjectStanding = productId === 'meadow' ? projectStandings.onHold : projectStandings.active;
	const people = { assigneeIds, nextActionIds: assigneeIds };
	return { id, title: id, area, status, dueDate: null, productId, productName: productId, productStanding, ...people, href: `/${id}` };
}

const jobs = [
	jobOf('insurance', 'harbour', taskStatuses.backlog, [james]),
	jobOf('accounts', 'harbour', taskStatuses.inProgress, [james, jeremy]),
	jobOf('listing', 'meadow', taskStatuses.onHold, []),
	jobOf('stripe', 'meadow', taskStatuses.backlog, [jeremy])
];

const idsOf = (items: TeamWorkItem[]) => items.map(({ id }) => id);

describe('jobsShownBy', () => {
	it('lets every job through when nothing is asked', () => {
		expect(idsOf(jobsShownBy(jobs, everyJob))).toEqual(['insurance', 'accounts', 'listing', 'stripe']);
	});

	it('shows the jobs a person has, shared or alone, or the ones nobody has', () => {
		expect(idsOf(jobsShownBy(jobs, { ...everyJob, assignedTo: jeremy }))).toEqual(['accounts', 'stripe']);
		expect(idsOf(jobsShownBy(jobs, { ...everyJob, assignedTo: nobodyAssigned }))).toEqual(['listing']);
	});

	it('narrows by product and by status together', () => {
		expect(idsOf(jobsShownBy(jobs, { ...everyJob, productId: 'meadow' }))).toEqual(['listing', 'stripe']);
		expect(idsOf(jobsShownBy(jobs, { ...everyJob, assignedTo: james, productId: 'harbour', status: taskStatuses.backlog }))).toEqual(['insurance']);
	});
});

describe('jobsShownBy, a person asked for', () => {
	it('shows the jobs whose next move is theirs, not the ones assigned to them that wait on someone else', () => {
		const waitingOnJeremy = { ...jobOf('cover', 'harbour', taskStatuses.backlog, [james]), nextActionIds: [jeremy] };
		const shown = jobsShownBy([waitingOnJeremy], { ...everyJob, assignedTo: jeremy });
		expect(idsOf(shown)).toEqual(['cover']);
		expect(jobsShownBy([waitingOnJeremy], { ...everyJob, assignedTo: james })).toEqual([]);
	});
});

describe('jobsShownBy, by how the product stands', () => {
	it('shows the active products’ jobs by default, and the ones on hold only when asked', () => {
		expect(idsOf(jobsShownBy(jobs, activeJobs))).toEqual(['insurance', 'accounts']);
		expect(idsOf(jobsShownBy(jobs, { ...everyJob, standing: projectStandings.onHold }))).toEqual(['listing', 'stripe']);
	});
});
