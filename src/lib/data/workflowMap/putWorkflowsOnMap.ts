import { strayWorkflowStation } from './mapWorkflows';
import type { AmendingMap, AmendingStep } from './amendingMap';
import type { MapWorkflow } from './workflowMap';

export const workflowWords = (key: string) => `workflow "${key}"`;

/** Takes off the workflows named, refusing one the map does not hold. Its stations stay. */
export function removeWorkflows(map: AmendingMap, workflowKeys: string[]): AmendingStep {
	for (const workflowKey of workflowKeys) {
		const isHeld = map.workflows.some((workflow) => workflow.key === workflowKey);
		if (!isHeld) return { refusal: `The map holds no ${workflowWords(workflowKey)} to remove: read_workflow_map lists its workflows.` };
		map.workflows = map.workflows.filter((workflow) => workflow.key !== workflowKey);
		map.removed.push(workflowWords(workflowKey));
	}
	return null;
}

/** Puts each workflow whole: one whose key the map holds is replaced where it stands, a new one goes at the end. */
export function putWorkflows(map: AmendingMap, workflows: MapWorkflow[]): AmendingStep {
	for (const workflow of workflows) {
		const heldAt = map.workflows.findIndex((held) => held.key === workflow.key);
		const isNew = heldAt < 0;
		if (isNew) map.workflows.push(workflow);
		if (!isNew) map.workflows[heldAt] = workflow;
		const changed = isNew ? map.added : map.replaced;
		changed.push(workflowWords(workflow.key));
	}
	return null;
}

/** Refuses an amendment that leaves a workflow naming a station the map no longer holds. */
export function refuseStrayWorkflowStations(map: AmendingMap): AmendingStep {
	const stray = strayWorkflowStation(map.workflows, map.lines);
	if (stray === null) return null;
	return { refusal: `${stray} Put the workflow again without that station, or remove the workflow, in the same amendment.` };
}
