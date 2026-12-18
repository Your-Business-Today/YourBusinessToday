import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { selfDeclaredBusinessesTable } from './selfDeclaredBusinessRecord';

/** A business that connected by itself and that staff have not yet linked to a lead: who accepted its terms, and when. */
export type SelfConnectedBusiness = {
	organisationId: string;
	companyNumber: string;
	companyName: string;
	acceptedName: string;
	acceptedRole: string;
	acceptedAt: string;
};

const columns = 'organisation_id, company_number, company_name, accepted_name, accepted_role, accepted_at';

function businessOf(row: Record<string, unknown>): SelfConnectedBusiness {
	return {
		organisationId: row.organisation_id as string,
		companyNumber: row.company_number as string,
		companyName: row.company_name as string,
		acceptedName: row.accepted_name as string,
		acceptedRole: row.accepted_role as string,
		acceptedAt: row.accepted_at as string
	};
}

/**
 * The businesses still waiting for staff to link them, newest first. Only staff reach this, and the rows are the
 * accounts' own, so they are read with the service key.
 */
export async function listSelfConnectedBusinesses(): Promise<SelfConnectedBusiness[]> {
	const service = supabaseServiceClient();
	const { data, error } = await service
		.from(selfDeclaredBusinessesTable)
		.select(columns)
		.is('linked_at', null)
		.order('accepted_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data.map(businessOf);
}
