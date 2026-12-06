import { describe, expect, it } from 'vitest';
import { teamWorkAcross, teamWorkGroups } from './organisationTeamWork';
import { documentInputItemsOf, taskItemsOf } from './teamWorkItems';
import { departments } from './department';
import { documentInputArea } from './teamWorkArea';
import { taskStatuses } from './taskStatus';

const harbour = { id: 'harbour', name: 'Harbour site', status: 'building' as const };
const meadow = { id: 'meadow', name: 'Meadow app', status: 'on_hold' as const };

function taskOf(id: string, projectId: string, department: (typeof departments)[keyof typeof departments], dueDate: string | null) {
	return { id, projectId, department, title: id, status: taskStatuses.backlog, dueDate };
}

const contractPack = { id: 'request', documentTitle: 'Contract pack', askedOf: 'nigel', placeId: meadow.id, placeName: meadow.name, href: '/projects/meadow/documents/pack' };

describe('teamWorkGroups', () => {
	const groups = teamWorkGroups(
		taskItemsOf(
			[
				taskOf('insurance', harbour.id, departments.administration, null),
				taskOf('accounts', meadow.id, departments.administration, '2026-11-20'),
				taskOf('pitch', meadow.id, departments.sales, '2026-11-12')
			],
			[harbour, meadow]
		)
	);

	it('groups every product’s jobs by department, Administration, Sales, then Marketing', () => {
		expect(groups.map(({ label, items }) => [label, items.length])).toEqual([
			['Administration', 2],
			['Sales', 1],
			['Marketing', 0]
		]);
	});

	it('puts the soonest due first, an undated job last, each naming its product and opening its task', () => {
		const [administration] = groups;
		expect(administration.items.map(({ id, productName }) => [id, productName])).toEqual([
			['accounts', 'Meadow app'],
			['insurance', 'Harbour site']
		]);
		expect(administration.items[0].href).toBe('/projects/meadow/tasks/accounts');
	});

	it('lists every department’s jobs as one, the soonest due first, each keeping its department', () => {
		expect(teamWorkAcross(groups).map(({ id, area }) => [id, area])).toEqual([
			['pitch', departments.sales],
			['accounts', departments.administration],
			['insurance', departments.administration]
		]);
	});

	it('adds Development and Documents after the team’s departments only when a question or a review waits there', () => {
		const questionOnBuild = taskItemsOf([taskOf('exit-email', harbour.id, departments.development, null)], [harbour]);
		const withAsks = teamWorkGroups([...questionOnBuild, ...documentInputItemsOf([contractPack], [meadow])]);
		expect(withAsks.map(({ label, items }) => [label, items.length])).toEqual([
			['Administration', 0],
			['Sales', 0],
			['Marketing', 0],
			['Development', 1],
			['Documents', 1]
		]);
	});
});

describe('documentInputItemsOf', () => {
	it('gives the person asked the review and the next move, and opens the document', () => {
		const [review] = documentInputItemsOf([contractPack], [meadow]);
		expect(review).toMatchObject({
			title: 'Input asked on Contract pack',
			area: documentInputArea,
			status: null,
			productName: 'Meadow app',
			productStanding: 'on_hold',
			assigneeIds: ['nigel'],
			nextActionIds: ['nigel'],
			href: '/projects/meadow/documents/pack'
		});
	});
});

describe('the standing of the product an item is on', () => {
	it('stands as its product does, and a document kept on the organisation itself is active', () => {
		const [onHarbour] = taskItemsOf([taskOf('insurance', harbour.id, departments.administration, null)], [harbour, meadow]);
		const [onOrganisation] = documentInputItemsOf([{ ...contractPack, placeId: 'organisation' }], [harbour, meadow]);
		expect([onHarbour.productStanding, onOrganisation.productStanding]).toEqual(['active', 'active']);
	});
});
