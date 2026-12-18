import { getOwingPerson } from '$lib/server/owed/owingPerson';
import { getSaidToPerson } from './getSaidToPerson';
import { markSaidToYouSeen } from './markSaidToYouSeen';
import { reachableProjectIds } from '$lib/server/mcp/projectAccess';
import type { CompanyScope } from '$lib/server/owed/companyScope';
import type { McpCaller } from '$lib/server/mcp/resolveMcpCaller';
import type { SeenSubject } from '$lib/data/seenSubjectKey';

const nothingNamed = 'Name the goal or task whose words were seen (taskId or goalId), or say everything. Nothing was marked seen.';

/**
 * The one command behind the page's Seen presses and the connector's mark_said_to_me_seen: the caller has
 * seen what was said to them on these goals and tasks. Answers why it was refused, or null once marked.
 */
export async function seeSaidOn(caller: McpCaller, subjects: SeenSubject[]): Promise<string | null> {
	if (subjects.length === 0) return nothingNamed;
	return markSaidToYouSeen(caller.supabase, { accountId: caller.accountId, subjects, projectIds: reachableProjectIds(caller) });
}

/** Everything said to the caller within the scope is marked seen at once; answers how many goals and tasks it was. */
export async function seeEverythingSaid(caller: McpCaller, scope: CompanyScope): Promise<number> {
	const person = await getOwingPerson(caller.supabase, caller.accountId, null);
	const said = await getSaidToPerson(caller.supabase, { person, projectIds: scope.projectIds, isStaff: caller.isStaff });
	if (said.length === 0) return 0;
	const refusal = await seeSaidOn(caller, said);
	if (refusal !== null) throw new Error(refusal);
	return said.length;
}
