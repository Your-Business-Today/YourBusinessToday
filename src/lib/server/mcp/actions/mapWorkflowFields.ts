import { workflowMapLimits as limits } from '$lib/data/workflowMap/workflowMapLimits';
import { objectSchema, textField } from '../actionTypes';

const workflowSchema = objectSchema(
	{
		key: textField(`Your own key for the workflow, lower-case words joined by hyphens, at most ${limits.keyLength} characters; keep it in every version`),
		name: textField(`What the business calls this run of work, such as "Order to paid invoice"; at most ${limits.nameLength} characters`),
		startedBy: textField(`What starts it, as one sentence: a customer asks for a quote; at most ${limits.startedByLength} characters`),
		outcome: textField(`What it ends in, as one sentence: the invoice is paid; at most ${limits.outcomeLength} characters`),
		stationKeys: {
			type: 'array',
			items: { type: 'string' },
			description: `The keys of the stations the work passes, in order, each one on this map; at most ${limits.mostStationsInAWorkflow}`
		}
	},
	['key', 'name', 'startedBy', 'outcome', 'stationKeys']
);

/** The workflows a whole map is filed with. Left out, the workflows of the version before are kept. */
export const mapWorkflowsField = {
	type: 'array',
	items: workflowSchema,
	description:
		`The named workflows of the business, at most ${limits.mostWorkflows}: each a run of work through this map's stations. ` +
		'Left out, the workflows the version before named are kept; an empty list names none'
};

/** The workflows an amendment puts: one whose key the map holds is replaced whole. */
export const amendedWorkflowsField = {
	type: 'array',
	items: workflowSchema,
	description: 'Workflows to put, whole: one whose key the map holds is replaced, a new one is added after the others'
};
