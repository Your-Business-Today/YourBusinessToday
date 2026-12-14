import { formatBritishDateTime } from './britishDate';
import { deployWindowOutcomes, deployWindowStarts, type DeployWindow, type DeployWindowHistory, type DeployWindowStart } from './deployWindow';
import { stagingBranch } from './stagingBranch';
import type { DeployTime } from './deployTime';
import type { UkClock } from './ukClock';

export type DeployWindowFact = { label: string; href?: string; detail?: string };

type WindowedProject = { deployStagingAt: DeployTime; defaultBranch: string; deploysOnMerge?: boolean };

const failedMark = '✗';

const deploysOnMergeFact: DeployWindowFact = { label: `${stagingBranch} deploys after each merge` };

/** How the last promotion is said to have started; the timed window needs no words. */
const startedByWords: Record<DeployWindowStart, string> = {
	[deployWindowStarts.window]: '',
	[deployWindowStarts.manual]: ' by hand',
	[deployWindowStarts.merge]: ' on merge'
};

/**
 * The project header's facts: that staging deploys after each merge, for a project set to deploy on merge; when the next
 * timed window is, for a project with a deploy time; and what the last promotion did, by the window, by hand or on merge,
 * with the tasks it carried as the detail.
 */
export function deployWindowFacts(project: WindowedProject, history: DeployWindowHistory, clock: UkClock): DeployWindowFact[] {
	const onMergeFact = project.deploysOnMerge === true ? deploysOnMergeFact : null;
	const windowFact = nextWindowFact(project.deployStagingAt, history.lastTimed, clock);
	const facts = [onMergeFact, windowFact, lastRunFact(history.latest, project.defaultBranch)];
	return facts.filter((fact) => fact !== null);
}

/** The same facts as one sentence for the connector's read_project, then what the last promotion carried; '' when there is nothing to say. */
export function describeDeployWindow(project: WindowedProject, history: DeployWindowHistory, clock: UkClock): string {
	const facts = deployWindowFacts(project, history, clock);
	if (facts.length === 0) return '';
	const clauses = facts.map((fact) => (fact.href === undefined ? fact.label : `${fact.label} (${fact.href})`));
	return `Deploy window: ${clauses.join('; ')}.${carriedLines(history.latest)}`;
}

function nextWindowFact(deployTime: DeployTime, lastTimed: DeployWindow | null, clock: UkClock): DeployWindowFact | null {
	if (deployTime === null) return null;
	const isTodayDone = lastTimed?.windowDate === clock.date && lastTimed.outcome !== deployWindowOutcomes.failed;
	const day = isTodayDone ? 'tomorrow' : 'today';
	return { label: `${stagingBranch} deploys ${day} at ${deployTime}` };
}

function lastRunFact(lastRun: DeployWindow | null, defaultBranch: string): DeployWindowFact | null {
	if (lastRun === null) return null;
	const when = formatBritishDateTime(lastRun.ranAt);
	const startedBy = startedByWords[lastRun.startedBy] ?? '';
	if (lastRun.outcome === deployWindowOutcomes.failed) return { label: `${failedMark} deploy${startedBy} ${when}: ${lastRun.note}` };
	if (lastRun.outcome === deployWindowOutcomes.nothingToPromote) return { label: `nothing to promote${startedBy} ${when}` };
	return { label: `${stagingBranch} sent to ${defaultBranch}${startedBy} ${when}`, href: lastRun.pullRequestUrl, ...detailOf(lastRun) };
}

function detailOf(lastRun: DeployWindow): { detail?: string } {
	return lastRun.summary === '' ? {} : { detail: lastRun.summary };
}

function carriedLines(lastRun: DeployWindow | null): string {
	if (lastRun === null || lastRun.summary === '') return '';
	return `\nIt carried:\n${lastRun.summary}`;
}
