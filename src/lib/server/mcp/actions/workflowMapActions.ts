import { mapConceptsNotSpecimens, mapShapeSentence } from '$lib/data/workflowMap/workflowMapWords';
import { isRefused } from '$lib/server/filing/filedText';
import { keepFiledWorkflows } from '$lib/server/workflowMap/keepFiledWorkflows';
import { validateWorkflowMap } from '$lib/server/workflowMap/validateWorkflowMap';
import { sourceKindRefusal, validateSourceKind } from '$lib/server/businessBrain/validateSourceKind';
import { sourceKindField } from './sourceKindField';
import { leadToFileForField } from '../leadOrganisationFiling';
import { objectSchema } from '../actionTypes';
import { amendWorkflowMapActionName } from './amendWorkflowMapActionName';
import { contextOrganisation } from './contextOrganisation';
import { fileCheckedWorkflowMap } from './fileCheckedWorkflowMap';
import { filedWorkflowMapAnswer } from './filedWorkflowMapAnswer';
import { readWorkflowMapAnswer } from './readWorkflowMapAnswer';
import { organisationIdField } from './organisationDetailsFields';
import { mapViewField } from './mapViewField';
import { mapWorkflowsField } from './mapWorkflowFields';
import { workflowMapFields } from './workflowMapFields';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

export const workflowMapActions: McpAction[] = [
	{
		name: 'file_workflow_map',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary:
			"file a whole new version of an organisation's workflow map, Before or AI-first (stage after): its roles, outside parties and " +
			'systems as lines, their tasks as stations, the hand-overs between them and what arrives from outside',
		guidance:
			'Each call files the next numbered version of that stage and never changes one already filed, so give the ' +
			`whole map, not only what changed; for a small change to a map already filed, such as one station, line or hand-over, use ${amendWorkflowMapActionName}. ` +
			'Filing whole, read_workflow_map first and carry every line and station forward with its ' +
			'key, the same in Before and AI-first, so each keeps its place on the map. An organisation we already work with ' +
			`files today's map as after only. Once the client confirms a Before it is frozen and no further Before is filed; ` +
			`the AI-first map is filed again as each product ships. Current is never filed: it is worked out from the two. ${mapShapeSentence} ${mapConceptsNotSpecimens} File it on the person's yes. ` +
			'Every value is checked against its limit and refused, never cut.',
		inputSchema: objectSchema(
			{ organisationId: organisationIdField, clientId: leadToFileForField, ...workflowMapFields, workflows: mapWorkflowsField, sourceKind: sourceKindField },
			['stage', 'lines']
		),
		run: async (caller, input) => fileMap(caller, input)
	},
	{
		name: 'read_workflow_map',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary:
			"read an organisation's Before, Current and AI-first workflow maps, or one of them, with every line and its kind, station, hand-over and arrival " +
			"and their keys, and where each station stands with the client: right, not right with what is wrong, or not checked",
		guidance:
			'An organisation starts with no map: its first filing is version 1 of that stage. Leave stage out for all three. Current is the business today, worked out on every read from the AI-first map with each station still only planned shown as the Before has it done; it is never filed, marked or confirmed. ' +
			'A station the client marked not right is put right in the next version filed; a station left unchanged keeps its mark. ' +
			`To change one part of a filed map without filing it whole, use ${amendWorkflowMapActionName}. ` +
			'Each map ends with the phrases and lines that are not words of the glossary: the map and the domain join through the words.',
		inputSchema: objectSchema({ organisationId: organisationIdField, stage: mapViewField }, ['organisationId']),
		run: async (caller, input) => readWorkflowMapAnswer(caller, input)
	}
];

async function fileMap(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await contextOrganisation(caller, input);
	if (typeof organisation === 'string') return organisation;
	const given = validateWorkflowMap(input);
	if (isRefused(given)) return given.refusal;
	const sourceKind = validateSourceKind(input.sourceKind);
	if (sourceKind === null) return sourceKindRefusal;
	const isNamingWorkflows = input.workflows !== undefined && input.workflows !== null;
	const draft = isNamingWorkflows ? given : await keepFiledWorkflows(caller.supabase, organisation.id, given);
	if (isRefused(draft)) return draft.refusal;
	const filed = await fileCheckedWorkflowMap(caller, organisation, draft, sourceKind);
	if (typeof filed === 'string') return filed;
	return filedWorkflowMapAnswer(organisation.name, filed.versionNumber, draft, filed.questions);
}
