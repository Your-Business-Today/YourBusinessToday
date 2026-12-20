import { assignedToYouLine } from '$lib/data/assignedTaskLine';
import { databaseKindLabels } from '$lib/data/databaseKind';
import { hasDatabase, migrationsFolderOf } from '$lib/data/projectDatabase';
import { personalProjectLabel } from '$lib/data/personalProject';
import { internalProjectLabel } from '$lib/data/internalProject';
import { goalSectionLines } from './describeGoal';
import { howItWorksLine } from './describeHowItWorks';
import { noRepositoryRecorded, repositoryLine } from './describeRepository';
import { projectStatusLabels } from '$lib/data/projectStatus';
import { backlogSideLines } from './describeBacklogSides';
import type { InternalItemFacts } from './describeInternalItems';
import type { Goal } from '$lib/server/goals/goalRecord';
import type { Project } from '$lib/server/projects/projectRecord';
import type { TaskTreeNode } from '$lib/server/projects/buildTaskTree';

export const noSuchProject =
	'No project you are on has that id. Call list_projects for the ones you own and the ones you are on.';

/** The sentences read_project works out from other tables: the refactor, kit and deploy line, and the project's type. */
export type ProjectReadingLines = { cadenceLine: string; typeLine: string };

type OpenWork = { openTaskCount: number; assignedTaskCount: number };

/** The project's name, marked "(internal)" when it is not software. */
export function listedName(project: { name: string; isInternal: boolean }): string {
	if (!project.isInternal) return project.name;
	return `${project.name} (${internalProjectLabel.toLowerCase()})`;
}

/** " for The Construction Company", or ", personal" for a project under no organisation. */
export function forOrganisation(project: { organisationName: string }): string {
	if (project.organisationName !== '') return ` for ${project.organisationName}`;
	return `, ${personalProjectLabel.toLowerCase()}`;
}

/** "72 open", with ", 3 assigned to you" when any of it is the caller's. */
export function openWorkPhrase(project: OpenWork): string {
	const assignedLine = assignedToYouLine(project.assignedTaskCount);
	if (assignedLine === '') return `${project.openTaskCount} open`;
	return `${project.openTaskCount} open, ${assignedLine}`;
}

export function describeProject(
	project: Project,
	goals: Goal[],
	backlog: TaskTreeNode[],
	lines: ProjectReadingLines,
	facts: InternalItemFacts,
	isStaff: boolean
): string {
	return [
		`${project.name} — ${projectStatusLabels[project.status]} (id: ${project.id})`,
		descriptionLine(project),
		lines.typeLine,
		codeLine(project, lines.cadenceLine),
		databaseLine(project),
		'',
		...goalSectionLines(goals, isStaff),
		...backlogSideLines(backlog, goals, facts)
	].join('\n').trimEnd();
}

export function descriptionLine(project: { description: string }): string {
	if (project.description === '') return 'No description yet.';
	return project.description;
}

function codeLine(project: Project, cadenceLine: string): string {
	if (project.repositoryUrl === '') return `${noRepositoryRecorded}, so nothing is built or refactored by itself.`;
	return `${repositoryLine(project)} ${cadenceLine}\n${howItWorksLine(project)}`;
}

function databaseLine(project: Project): string {
	const { database } = project;
	if (!hasDatabase(database)) return 'No database recorded.';
	return `Database: ${databaseKindLabels[database.kind]}, migrations in ${migrationsFolderOf(database)}, each run by GitHub when the merge that adds it lands.`;
}
