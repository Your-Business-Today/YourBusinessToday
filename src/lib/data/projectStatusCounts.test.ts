import { describe, expect, it } from 'vitest';
import { countByStatusFilter } from './projectStatusCounts';

const projects = [
	{ name: 'Carp Mania', status: 'building' as const },
	{ name: 'Cod Mania', status: 'on_hold' as const },
	{ name: 'Portal Template', status: 'maintenance' as const },
	{ name: 'Jewel Bespoke Build', status: 'closed' as const }
];

describe('counting projects for each status tab', () => {
	it('counts each tab with the search as it stands', () => {
		const counts = countByStatusFilter(projects, { status: 'building', searchText: 'mania' });
		expect(counts.get('all')).toBe(2);
		expect(counts.get('building')).toBe(1);
		expect(counts.get('on_hold')).toBe(1);
		expect(counts.get('maintenance')).toBe(0);
	});

	it('counts a maintenance project with no open task, because maintenance is not finished', () => {
		const counts = countByStatusFilter(projects, { status: 'all', searchText: '' });
		expect(counts.get('maintenance')).toBe(1);
	});

	it('counts every project in the All tab, closed ones included', () => {
		const counts = countByStatusFilter(projects, { status: 'all', searchText: '' });
		expect(counts.get('closed')).toBe(1);
		expect(counts.get('all')).toBe(projects.length);
	});
});
