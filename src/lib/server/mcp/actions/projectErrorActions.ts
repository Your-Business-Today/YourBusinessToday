import { errorReportDoorPath } from '$lib/server/projectErrors/errorReportDoor';
import { findProjectErrors } from '$lib/server/projectErrors/keptProjectErrors';
import { makeProjectErrorKey } from '$lib/server/projectErrors/projectErrorKeys';
import { resolveProjectError } from '$lib/server/projectErrors/resolveProjectError';
import { portalAddress } from '$lib/portal/portalAddress';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { objectSchema, readText, textField, type McpAction } from '../actionTypes';
import { noReachableProject, notTheOwner, ownedProject, reachableProject } from '../projectAccess';
import { describeProjectErrors } from './describeProjectErrors';

const projectOnly = objectSchema({ projectId: textField('The project, as list_projects gives its id') }, ['projectId']);

const resolvedError = objectSchema(
	{ projectId: textField('The project, as list_projects gives its id'), errorId: textField('The error, as list_project_errors gives it as errorId') },
	['projectId', 'errorId']
);

const keyGuidance =
	'The key is shown once, here, and only its fingerprint is kept: give it straight to the person setting up the reporting system. ' +
	'Making a new key stops the old one working, so make one only when the person asks.';

function madeKeyWords(projectId: string, key: string): string {
	const door = `${portalAddress.origin}${errorReportDoorPath(projectId)}`;
	return [
		`A new reporting key is made, and any key before it no longer works. It is shown this once: ${key}`,
		`The system reports each error with POST ${door}, the header "Authorization: Bearer <key>" and a JSON body of whatFailed, whereFailed, occurredAt, release and signedInRole.`
	].join('\n');
}

export const projectErrorActions: McpAction[] = [
	{
		name: 'list_project_errors',
		area: 'projects',
		audience: 'everyone',
		isWrite: false,
		summary: "list a project's error log: each error its own system reported, with how many times, when it was first and last seen, the release, the signed-in role and whether it is open or resolved",
		inputSchema: projectOnly,
		run: async (caller, input) => {
			const project = await reachableProject(caller, readText(input, 'projectId'));
			if (project === null) return noReachableProject;
			return describeProjectErrors(await findProjectErrors(caller.supabase, project.id), project.name);
		}
	},
	{
		name: 'make_project_error_key',
		area: 'projects',
		audience: 'everyone',
		isWrite: true,
		guidance: keyGuidance,
		summary: "make the key a project's own system reports its errors with, replacing any key before it; only the project's owner can",
		inputSchema: projectOnly,
		run: async (caller, input) => {
			const project = await ownedProject(caller, readText(input, 'projectId'));
			if (project === null) return notTheOwner;
			const key = await makeProjectErrorKey(supabaseServiceClient(), project.id, caller.accountId);
			return madeKeyWords(project.id, key);
		}
	},
	{
		name: 'resolve_project_error',
		area: 'projects',
		audience: 'everyone',
		isWrite: true,
		summary: "mark one of a project's open errors resolved, which clears its notice for everyone on the project; if it happens again it opens again",
		inputSchema: resolvedError,
		run: async (caller, input) => {
			const project = await reachableProject(caller, readText(input, 'projectId'));
			if (project === null) return noReachableProject;
			const resolution = await resolveProjectError(supabaseServiceClient(), project.id, readText(input, 'errorId'), caller.accountId);
			return resolution.message;
		}
	}
];
