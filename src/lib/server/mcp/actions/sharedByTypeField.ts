import { readOptionalFlag } from '../actionTypes';
import { sharedFixRefusal } from '$lib/data/sharedFaults/sharedFault';
import { raiseAcrossType, type RaisedSibling } from '$lib/server/sharedFaults/raiseAcrossType';
import type { NewTaskSeed } from '$lib/server/projects/createTask';
import type { McpCaller } from '../resolveMcpCaller';
import type { Project } from '$lib/server/projects/projectRecord';

export const sharedByTypeField = {
	type: 'boolean',
	description:
		'For a bug only: true when the fault is in what the project’s type shares, such as every customer portal’s shell. ' +
		'One FIX is then raised on each active product of the type in the same call, each naming its own repository and its siblings.'
};

const sharingRefusedFlag = 'sharedByType is true or false.';

/** Whether create_task was asked to raise the FIX on every product of the type, or why that cannot be done. */
export function readSharedByType(input: Record<string, unknown>, project: Project, seed: NewTaskSeed): { isShared: boolean } | { refusal: string } {
	const isShared = readOptionalFlag(input, 'sharedByType');
	if (isShared === null) return { refusal: sharingRefusedFlag };
	if (!isShared) return { isShared };
	const refusal = sharedFixRefusal(project, seed);
	return refusal === null ? { isShared } : { refusal };
}

/** Raises the FIX on the type's other products when asked, and says where; nothing when it was not asked. */
export async function shareAcrossTypeWhenAsked(
	caller: McpCaller,
	project: Project,
	first: { taskId: string; seed: NewTaskSeed },
	isShared: boolean
): Promise<string> {
	if (!isShared) return '';
	const siblings = await raiseAcrossType(caller.supabase, project, first, caller.accountId);
	return siblingsSentence(siblings);
}

function siblingsSentence(siblings: RaisedSibling[]): string {
	if (siblings.length === 0) return ' No other active product of its type was found, so it stands alone.';
	const named = siblings.map((sibling) => `${sibling.projectName} (task id: ${sibling.taskId})`).join(', ');
	return ` The same FIX was raised on ${named}, and each names the others.`;
}
