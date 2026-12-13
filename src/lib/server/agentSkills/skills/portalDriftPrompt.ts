import { portalStampListLines } from './portalStampLists';
import { projectTypeKeys } from '$lib/data/projectTypes/projectType';
import { agentSkillRunLimits } from '$lib/data/agentSkills/agentSkillRules';

export const portalDriftKey = 'portal_drift_check';

const { longestOutcome } = agentSkillRunLimits;

const beforeYouStart = `How to run the portal drift check. Follow every line.

What it is. A regular reading of how far the live customer portals have drifted apart in what the type shares. There is no template: the live portals are the truth, and the reference portal's copy wins where two disagree. It only reads. It changes no repository, sends nothing and raises no tasks.

Before you start.
1. The portals. Run list_project_types for the customer portal type's reference project. Run list_projects with projectType ${projectTypeKeys.customerPortal}, and read_project on each live portal for its repository.
2. The last check. Run list_agent_skill_runs for the reference project and the key ${portalDriftKey}. If there was one, open its report: this check covers the commits since it. A first check covers the last 90 days.
3. Clone each live portal with enough history to reach back that far.`;

const whatToCompare = `What to compare. Only what the type shares is compared. Leave out what belongs to each company:
${portalStampListLines()}
For every other file any live portal holds, after putting each company's own names and words back to one form, sort it as one of:
- Shared: every live portal's copy reads the same.
- Diverged: the portals' copies differ.
- Held by some only: one or more portals lack it.
For each diverged or partly held file, list the commits since the last check that one portal has and the others lack: its short hash, date, message and files. Group them by the portal they came from, the reference portal first.`;

const theReport = `The report. Publish it as an Artifact, private until the person shares it. Its sections, in this order:
1. Where things stand: one paragraph, with the counts of shared, diverged and partly held files and how they moved since the last check.
2. Changes to carry: the commits found above, by portal. For each, say which it most likely is: a fix or feature every portal of the type should have, or a place that portal rightly went its own way. The person decides.
3. Not checked: anything you could not read, and why.
Never invent a file, a commit or a cause. When the person decides a change is a fault in what the type shares, it is raised as one FIX with create_task and sharedByType true, which lands it on every portal at once; you raise nothing yourself.`;

const recordingTheRun = `Record the run. Only once the report is published and the person has seen it, run record_agent_skill_run with the key ${portalDriftKey} on every live customer portal's projectId, each with:
- outcome: one line, at most ${longestOutcome} characters, with the counts and the main thing to carry.
- reportUrl: the link to the report.
- needsAttention: true when any commit is waiting to be carried, false otherwise.
How often: monthly, and weekly while many changes wait to be carried; change it only on the person's yes, with set_agent_skill_cadence.`;

/** The portal drift check, whole, as a Claude follows it. */
export const portalDriftPrompt = [beforeYouStart, whatToCompare, theReport, recordingTheRun].join('\n\n');
