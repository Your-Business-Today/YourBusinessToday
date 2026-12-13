import { findProjectType, type ProjectType } from './projectType';

export const unknownProjectType = 'There is no project type with that key. Call list_project_types for the types there are.';
export const onlyStaffChooseReference = 'Only the Your Business Today team chooses the reference project of a type.';
export const projectHasNoType = 'The project has no type, so it cannot be the reference of one. Give it a type first.';

/** "Customer portal, reference Jewel PFP Portal", or the name alone while no reference is chosen. */
export function describeProjectType(type: ProjectType): string {
	if (type.referenceProjectId === null) return `${type.name}, no reference project chosen yet`;
	return `${type.name}, reference ${type.referenceProjectName}`;
}

/** read_project's line on the project's type: what it is, its reference, and whether this project is that reference. */
export function projectTypeLine(project: { id: string; projectType: string | null }, types: ProjectType[]): string {
	const type = findProjectType(types, project.projectType);
	if (type === null) return 'Type: none.';
	if (type.referenceProjectId === project.id) return `Type: ${type.name}, and this project is its reference.`;
	return `Type: ${describeProjectType(type)}.`;
}

/** ", a customer portal" in a list of projects, or nothing for a project with no type. */
export function projectTypePhrase(project: { projectType: string | null }, types: ProjectType[]): string {
	const type = findProjectType(types, project.projectType);
	if (type === null) return '';
	return `, a ${type.name.toLowerCase()}`;
}
