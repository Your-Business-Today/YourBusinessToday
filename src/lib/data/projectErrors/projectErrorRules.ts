/** The longest each reported field of a project error may be, as its column allows. */
export const projectErrorLimits = { longestWhatFailed: 500, longestWhereFailed: 500, longestRelease: 100, longestSignedInRole: 100 } as const;

/** How far ahead of the site's clock a report's own time may be before it is refused as a wrong clock. */
export const allowedClockDriftMinutes = 5;

/** Where a project error stands, as the status column allows. */
export const projectErrorStatuses = { open: 'open', resolved: 'resolved' } as const;

export type ProjectErrorStatus = (typeof projectErrorStatuses)[keyof typeof projectErrorStatuses];

export const projectErrorStatusLabels: Record<ProjectErrorStatus, string> = { open: 'Open', resolved: 'Resolved' };

/** The fields a report may carry, and nothing else: a client's record contents have no field to arrive in. */
export const errorReportFields = {
	whatFailed: 'whatFailed',
	whereFailed: 'whereFailed',
	occurredAt: 'occurredAt',
	release: 'release',
	signedInRole: 'signedInRole'
} as const;
