import { describe, expect, it } from 'vitest';
import { modulesWithPages } from './moduleLinks';
import type { OrganisationModule } from '$lib/data/organisationModules';

const sales: OrganisationModule = 'sales';

describe('the modules the side bar can list', () => {
	it('keeps Sales, whose page sends the person on to the Pipeline', () => {
		expect(modulesWithPages).toContain(sales);
	});
});
