import { companyFieldName } from '$lib/server/mcp/companyScopeAccess';
import { isAccountOnOrganisation } from '$lib/server/organisations/isAccountOnOrganisation';
import { validateRecordId } from '$lib/data/isUuid';
import type { SupabaseClient } from '@supabase/supabase-js';

export const todoCompanyOnAProject =
	`${companyFieldName}: a to-do on a project belongs to its project’s company and carries none of its own. ` +
	`Leave ${companyFieldName} out. Nothing was saved.`;
export const todoCompanyOwnerNotOn =
	`${companyFieldName}: the to-do’s owner is not on that organisation, or you cannot reach it. ` +
	'Call list_organisations for the ones you are on. Nothing was saved.';

/** The company a to-do on no project is given: left as it is when absent, cleared when null. */
export type TodoCompanyChange = { organisationId?: string | null };

/** Where a to-do sits, as far as its company goes: whose it is, and the project it is on, if any. */
export type TodoCompanyHolder = { ownerAccountId: string | null; projectId: string | null };

/**
 * The company asked for a to-do, checked where it enters: no change when the field is absent, none
 * when it is empty, and otherwise a company the to-do's owner is on and the person saving it reaches,
 * for a to-do on no project alone; else a refusal naming the field.
 */
export async function chooseTodoCompany(
	supabase: SupabaseClient,
	holder: TodoCompanyHolder,
	fields: Record<string, unknown>
): Promise<TodoCompanyChange | string> {
	const isGiven = companyFieldName in fields;
	if (!isGiven) return {};
	const organisationId = String(fields[companyFieldName] ?? '').trim();
	if (organisationId === '') return { organisationId: null };
	if (holder.projectId !== null) return todoCompanyOnAProject;
	const idRefusal = validateRecordId(companyFieldName, organisationId);
	if (idRefusal !== null) return `${companyFieldName}: ${idRefusal} Nothing was saved.`;
	const isOwnerOnIt = await isOwnerOn(supabase, holder, organisationId);
	if (!isOwnerOnIt) return todoCompanyOwnerNotOn;
	return { organisationId };
}

async function isOwnerOn(supabase: SupabaseClient, holder: TodoCompanyHolder, organisationId: string): Promise<boolean> {
	const { ownerAccountId } = holder;
	if (ownerAccountId === null) return false;
	return isAccountOnOrganisation(supabase, ownerAccountId, organisationId);
}
