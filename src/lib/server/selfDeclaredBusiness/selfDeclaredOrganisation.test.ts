import { describe, expect, it } from 'vitest';
import { createSelfDeclaredOrganisation, organisationRefusals } from './selfDeclaredOrganisation';
import type { SupabaseClient } from '@supabase/supabase-js';

const company = { companyNumber: '01234567', name: 'ACME LTD' };

function serviceWithNamesTaken(takenNames: string[]) {
	const inserted: string[] = [];
	const service = {
		from: () => ({
			insert: (row: { name: string }) => ({
				select: () => ({
					single: async () => {
						if (takenNames.includes(row.name)) return { data: null, error: { code: '23505' } };
						inserted.push(row.name);
						return { data: { id: 'new-organisation' }, error: null };
					}
				})
			})
		})
	};
	return { service: service as unknown as SupabaseClient, inserted };
}

describe('the organisation opened for a business that connected by itself', () => {
	it('is new, named as Companies House names the company', async () => {
		const { service, inserted } = serviceWithNamesTaken([]);
		expect(await createSelfDeclaredOrganisation(service, company, 'sam')).toEqual({ id: 'new-organisation' });
		expect(inserted).toEqual(['ACME LTD']);
	});

	it('carries the company number when another organisation has the name, and never joins that one', async () => {
		const { service, inserted } = serviceWithNamesTaken(['ACME LTD']);
		await createSelfDeclaredOrganisation(service, company, 'sam');
		expect(inserted).toEqual(['ACME LTD (01234567)']);
	});

	it('is refused when both names are taken, so staff link the account instead', async () => {
		const { service } = serviceWithNamesTaken(['ACME LTD', 'ACME LTD (01234567)']);
		expect(await createSelfDeclaredOrganisation(service, company, 'sam')).toEqual({ refusal: organisationRefusals.alreadyOpened });
	});
});
