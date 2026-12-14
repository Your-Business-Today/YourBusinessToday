import { describe, expect, it } from 'vitest';
import { parseProjectDetailsEdit } from './projectDetailsEdit';
import { deploysOnMergeRefusal } from '$lib/data/projectDetailsRules';
import { parseProjectRecord } from '$lib/server/projects/projectRecord';

const project = parseProjectRecord({ id: 'p1', owner_id: 'owner', name: 'Harbour Lane Portal', status: 'building', deploy_staging_at: '00:00:00' });

describe('deploy on merge through update_project_details', () => {
	it('keeps what the project has when it is left out, which is off until its owner ticks it', () => {
		expect(parseProjectDetailsEdit({ projectId: 'p1' }, project)).toMatchObject({ update: { deploysOnMerge: false, deployStagingAt: '00:00' } });
	});

	it('turns it on or off when given true or false, leaving the deploy time as it is', () => {
		expect(parseProjectDetailsEdit({ deploysOnMerge: true }, project)).toMatchObject({ update: { deploysOnMerge: true, deployStagingAt: '00:00' } });
		const ticked = { ...project, deploysOnMerge: true };
		expect(parseProjectDetailsEdit({ deploysOnMerge: false }, ticked)).toMatchObject({ update: { deploysOnMerge: false } });
	});

	it('refuses anything that is not true or false, never guessing', () => {
		for (const deploysOnMerge of ['yes', 1, 'true']) {
			expect(parseProjectDetailsEdit({ deploysOnMerge }, project)).toEqual({ refusal: deploysOnMergeRefusal });
		}
	});
});
