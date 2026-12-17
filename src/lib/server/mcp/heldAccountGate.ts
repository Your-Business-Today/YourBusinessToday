import { selfDeclaredLimitRefusals as refusals, selfDeclaredLimits as limits } from '$lib/data/selfDeclaredBusiness/selfDeclaredLimits';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { moduleOrganisationField } from './organisationModuleGate';
import { readText } from './actionTypes';
import type { McpCaller } from './resolveMcpCaller';

type ActionInput = Record<string, unknown>;
type Held = { organisationId: string; input: ActionInput };

const pageFilings: Record<string, (input: ActionInput) => number> = {
	file_business_brain_page: () => 1,
	file_business_brain_pages: (input) => countOfPages(input.pages)
};

function countOfPages(pages: unknown): number {
	if (!Array.isArray(pages)) return 0;
	return pages.length;
}

const fileGrant = 'grant_business_brain_file_upload';

/**
 * Null when the action may run, else why not: the caller opened its own business and is held to it until staff link
 * it, and the action names another organisation, or would take its brain past the pages, files or file size a
 * business that connected by itself may keep.
 */
export async function heldAccountRefusalOf(caller: McpCaller, actionName: string, input: ActionInput): Promise<string | null> {
	const organisationId = caller.heldOrganisationId ?? null;
	if (organisationId === null) return null;
	const namedOrganisationId = readText(input, moduleOrganisationField);
	const isAnotherBusiness = namedOrganisationId !== '' && namedOrganisationId !== organisationId;
	if (isAnotherBusiness) return refusals.anotherBusiness;
	const held = { organisationId, input };
	if (actionName in pageFilings) return pageLimitRefusal(held, pageFilings[actionName](input));
	if (actionName === fileGrant) return fileLimitRefusal(held);
	return null;
}

async function pageLimitRefusal({ organisationId }: Held, incomingPageCount: number): Promise<string | null> {
	const keptPageCount = await countKept('business_brain_pages', organisationId);
	if (keptPageCount + incomingPageCount > limits.mostBrainPages) return refusals.tooManyPages;
	return null;
}

async function fileLimitRefusal({ organisationId, input }: Held): Promise<string | null> {
	const byteCount = Number(input.byteCount ?? 0);
	if (byteCount > limits.largestFileByteCount) return refusals.fileTooLarge;
	const keptFileCount = await countKept('business_brain_files', organisationId);
	if (keptFileCount >= limits.mostBrainFiles) return refusals.tooManyFiles;
	return null;
}

async function countKept(table: string, organisationId: string): Promise<number> {
	const query = supabaseServiceClient().from(table).select('id', { count: 'exact', head: true });
	const { count, error } = await query.eq('organisation_id', organisationId);
	if (error) throw error;
	return count ?? 0;
}
