export const deployWindowOutcomes = {
	opened: 'opened',
	reused: 'reused',
	nothingToPromote: 'nothing_to_promote',
	failed: 'failed'
} as const;

export type DeployWindowOutcome = (typeof deployWindowOutcomes)[keyof typeof deployWindowOutcomes];

/** What set a promotion going: the project's timed window, a person pressing Deploy now, or a merge into staging on a project that deploys on merge. */
export const deployWindowStarts = { window: 'window', manual: 'manual', merge: 'merge' } as const;

export type DeployWindowStart = (typeof deployWindowStarts)[keyof typeof deployWindowStarts];

/** One run of a project's promotion: what started it, what it did, the pull request it opened or found, and what it carried. */
export type DeployWindow = {
	projectId: string;
	windowDate: string;
	ranAt: string;
	startedBy: DeployWindowStart;
	outcome: DeployWindowOutcome;
	pullRequestUrl: string;
	note: string;
	summary: string;
};

/** The project's latest run of either kind, for the header, and its latest timed window, for the daily rule. */
export type DeployWindowHistory = { latest: DeployWindow | null; lastTimed: DeployWindow | null };

export const noDeployWindows: DeployWindowHistory = { latest: null, lastTimed: null };
