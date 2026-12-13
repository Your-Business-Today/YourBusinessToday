import { findProjectType, isReferenceOf, type ProjectType } from './projectType';
import type { ProjectHeaderFact } from '$lib/data/projectHeaderFacts';

const referenceMark = 'reference';

/** The project's type on its header, with the reference project it follows, or that it is the reference itself. */
export function projectTypeFacts(project: { id: string; projectType: string | null }, types: ProjectType[]): ProjectHeaderFact[] {
	const type = findProjectType(types, project.projectType);
	if (type === null) return [];
	if (isReferenceOf(type, project.id)) return [{ label: `${type.name}, the ${referenceMark}`, detail: referenceDetail(type) }];
	return [{ label: type.name, ...referenceOf(type) }];
}

function referenceDetail(type: ProjectType): string {
	return `Where two ${type.name.toLowerCase()} products disagree, this project's copy wins.`;
}

function referenceOf(type: ProjectType): Partial<ProjectHeaderFact> {
	if (type.referenceProjectId === null) return { detail: 'No reference project chosen yet.' };
	return { detail: `Its ${referenceMark} is ${type.referenceProjectName}.`, href: `/projects/${type.referenceProjectId}` };
}
