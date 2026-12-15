import { mapStageNames } from '$lib/data/workflowMap/workflowMapWords';
import { organisationWorkflowMapPath } from '$lib/data/workflowMap/workflowMapPaths';
import type { ConfirmedMapVersion } from '$lib/server/workflowMap/readConfirmedMapVersions';
import type { MapWorkflow } from '$lib/data/workflowMap/workflowMap';

/** A service goal's link back to the client's confirmed workflow map it was raised from, naming the workflow it delivers. */
export function goalMapOriginLink(mapOrigin: ConfirmedMapVersion, workflow: MapWorkflow | null): { href: string; label: string } {
	const { organisationId, stage, versionNumber } = mapOrigin;
	const version = `${mapStageNames[stage]} version ${versionNumber}`;
	const delivers = workflow === null ? '' : `, to deliver its workflow ${workflow.name}`;
	return {
		href: organisationWorkflowMapPath(organisationId),
		label: `Raised from the client's confirmed workflow map, ${version}${delivers}`
	};
}
