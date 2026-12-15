import { strayWorkflowStation } from '$lib/data/workflowMap/mapWorkflows';
import { workflowMapLimits as limits } from '$lib/data/workflowMap/workflowMapLimits';
import { fieldsOf, isRefused, readRequiredText } from '$lib/server/filing/filedText';
import { readEach } from './readEachOnMap';
import { readMapKey } from './readMapWords';
import type { MapLine, MapWorkflow } from '$lib/data/workflowMap/workflowMap';
import type { Refusal } from '$lib/server/portal/portalFormReading';

const workflowList = { most: limits.mostWorkflows, field: 'workflows', label: 'Workflow' };

/** Reads the workflows a connector call gives, every value checked against its column, each key used once. */
export function readWorkflowsGiven(value: unknown): MapWorkflow[] | Refusal {
	const workflows = readEach(value, workflowList, readMapWorkflow);
	if (isRefused(workflows)) return workflows;
	const keys = workflows.map((workflow) => workflow.key);
	const repeatedKey = keys.find((key, index) => keys.indexOf(key) !== index);
	if (repeatedKey !== undefined) return { refusal: `Workflow key "${repeatedKey}" is used twice: each workflow has its own key.` };
	return workflows;
}

/** The workflows of a whole version, refused where one names a station the version's lines do not hold. */
export function validateMapWorkflows(value: unknown, lines: MapLine[]): MapWorkflow[] | Refusal {
	const workflows = readWorkflowsGiven(value);
	if (isRefused(workflows)) return workflows;
	const stray = strayWorkflowStation(workflows, lines);
	if (stray !== null) return { refusal: stray };
	return workflows;
}

function readMapWorkflow(candidate: unknown, label: string): MapWorkflow | Refusal {
	const fields = fieldsOf(candidate);
	const key = readMapKey(fields.key, `${label} key`);
	if (isRefused(key)) return key;
	const name = readRequiredText(fields.name, { field: `Workflow "${key}" name`, limit: limits.nameLength });
	if (isRefused(name)) return name;
	const startedBy = readRequiredText(fields.startedBy, { field: `Workflow "${key}" startedBy`, limit: limits.startedByLength });
	if (isRefused(startedBy)) return startedBy;
	const outcome = readRequiredText(fields.outcome, { field: `Workflow "${key}" outcome`, limit: limits.outcomeLength });
	if (isRefused(outcome)) return outcome;
	const stationList = { most: limits.mostStationsInAWorkflow, field: `Workflow "${key}" stationKeys`, label: `Workflow "${key}" station` };
	const stationKeys = readEach(fields.stationKeys, stationList, readMapKey);
	if (isRefused(stationKeys)) return stationKeys;
	if (stationKeys.length === 0) return { refusal: `Workflow "${key}" names no station: give its stations in the order the work passes them.` };
	return { key, name, startedBy, outcome, stationKeys };
}
