/** The pages beneath a project's board, by the segment of their address. */
export const projectSegments = {
	workflowMap: 'workflow-map',
	siteMap: 'site-map',
	requested: 'requested',
	staged: 'staged',
	deploys: 'deploys',
	errors: 'errors',
	videos: 'videos',
	brand: 'brand',
	documents: 'documents',
	deleted: 'deleted',
	goals: 'goals',
	people: 'people',
	agentSkills: 'agent-skills',
	legacyData: 'legacy-data'
} as const;

/** What the board's address can name: the department open on it. */
export const boardQueryKeys = { department: 'department' } as const;

export function projectHref(projectId: string, segment?: string): string {
	const boardHref = `/projects/${projectId}`;
	if (segment === undefined) return boardHref;
	return `${boardHref}/${segment}`;
}
