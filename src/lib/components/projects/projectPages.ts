import { boardSideLabels, boardSideOfTab, boardSides } from '$lib/data/boardSide';
import { boardTabs, parseBoardTab } from '$lib/data/boardTab';
import { isAtOrUnder } from '$lib/components/frame/framedPaths';
import { boardQueryKeys, projectHref, projectSegments } from './projectAddresses';
import type { FramePickOption } from '$lib/components/frame/framePicks';
import type { OpenProject } from '$lib/components/frame/frameTrail';

/** The top tabs of a product: building it, the team's own jobs on it, and its part of the organisation's workflow map. */
export type ProjectPage = 'development' | 'task-management' | 'videos' | 'brand' | 'documents' | 'workflow-map' | 'agent-skills' | 'legacy-data';

export const projectPages = {
	development: 'development',
	taskManagement: 'task-management',
	videos: 'videos',
	brand: 'brand',
	documents: 'documents',
	workflowMap: 'workflow-map',
	agentSkills: 'agent-skills',
	legacyData: 'legacy-data'
} as const;

export type ProjectPageLink = { key: ProjectPage; label: string; href: string };

const projectRoute = '/projects/[projectId]';
const workflowMapLabel = 'Workflow map';
const videosLabel = 'Videos';
const brandLabel = 'Brand';
const documentsLabel = 'Documents';
const taskManagementQuery = `?${boardQueryKeys.department}=${boardTabs.administration}`;
const tabPageSegments = ['', ...Object.values(projectSegments)];

/**
 * A product's top tabs: Development, holding its backlog, board, deploys and site map, its tutorial Videos, its Documents, and its
 * Workflow map, the stations of its organisation's map it runs. The team's own jobs sit on the organisation's Tasks page, so only a product under no
 * organisation keeps a Task Management tab, and only a product under one has a Brand, its own read over its organisation's. An internal project
 * is not a product, so it has Task Management and its Documents alone.
 */
export function projectPageLinks(projectId: string, isInternalProject = false, isUnderOrganisation = false): ProjectPageLink[] {
	const boardHref = projectHref(projectId);
	const taskManagement = { key: projectPages.taskManagement, label: boardSideLabels.internal, href: `${boardHref}${taskManagementQuery}` };
	const documents = { key: projectPages.documents, label: documentsLabel, href: projectHref(projectId, projectSegments.documents) };
	if (isInternalProject) return [taskManagement, documents];
	const development = { key: projectPages.development, label: boardSideLabels.development, href: boardHref };
	const workflowMapHref = projectHref(projectId, projectSegments.workflowMap);
	const workflowMap = { key: projectPages.workflowMap, label: workflowMapLabel, href: workflowMapHref };
	const videos = { key: projectPages.videos, label: videosLabel, href: projectHref(projectId, projectSegments.videos) };
	const brand = { key: projectPages.brand, label: brandLabel, href: projectHref(projectId, projectSegments.brand) };
	if (isUnderOrganisation) return [development, videos, brand, documents, workflowMap];
	return [development, taskManagement, videos, documents, workflowMap];
}

const pagesOfTheirOwn = [projectPages.workflowMap, projectPages.videos, projectPages.brand, projectPages.documents, projectPages.agentSkills, projectPages.legacyData];

/** The top tab a page sits under: Workflow map, Videos, Brand, Documents, Agent skills and Legacy data for theirs, Task Management for the team's jobs, Development for the rest. */
export function currentProjectPage(projectId: string, address: URL): ProjectPage {
	const ownPage = pagesOfTheirOwn.find((page) => isAtOrUnder(address.pathname, projectHref(projectId, page)));
	if (ownPage !== undefined) return ownPage;
	const namedTab = parseBoardTab(address.searchParams.get(boardQueryKeys.department));
	const isTeamWork = namedTab !== null && boardSideOfTab(namedTab) === boardSides.internal;
	if (address.pathname === projectHref(projectId) && isTeamWork) return projectPages.taskManagement;
	return projectPages.development;
}

/** Switching project keeps the same tab, and lands on the board from a task or a goal. The board keeps its side and view. */
export function samePageInProject(projectId: string, address: URL, switchedToId: string): string {
	const segment = address.pathname.slice(projectHref(projectId).length).replace(/^\//, '');
	if (!tabPageSegments.includes(segment)) return projectHref(switchedToId);
	if (segment === '') return `${projectHref(switchedToId)}${address.search}`;
	return projectHref(switchedToId, segment);
}

/** The organisation's projects to switch between, with the open one among them even when it sits elsewhere or is on hold. */
export function projectSwitchOptions(projects: FramePickOption[], openProject: FramePickOption): FramePickOption[] {
	if (projects.some(({ id }) => id === openProject.id)) return projects;
	return [{ id: openProject.id, name: openProject.name }, ...projects];
}

/** The project a page under a project's route has loaded; none on any other page, the client portal's among them. */
export function openProjectOn(routeId: string | null, pageData: { project?: OpenProject }): OpenProject | null {
	const { project } = pageData;
	if (routeId === null || project === undefined || !isAtOrUnder(routeId, projectRoute)) return null;
	return { id: project.id, name: project.name, organisationId: project.organisationId };
}
