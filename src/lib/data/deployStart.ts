import { deployWindowStarts, type DeployWindowStart } from './deployWindow';

/** What set a promotion going: the timed window, Deploy now pressed by hand, or a merge into staging. Nobody is named, since the pull request is public on GitHub. */
export type DeployStart = { startedBy: DeployWindowStart };

export const timedWindowStart: DeployStart = { startedBy: deployWindowStarts.window };

export const deployByHandStart: DeployStart = { startedBy: deployWindowStarts.manual };

export const deployOnMergeStart: DeployStart = { startedBy: deployWindowStarts.merge };

export function isStartedByHand(start: DeployStart): boolean {
	return start.startedBy === deployWindowStarts.manual;
}
