import { findProjectType, isReferenceOf, type ProjectType } from './projectType';

type ReferenceChoice = { projectTypes: ProjectType[]; canChooseTypeReference: boolean };

/** Whether the viewer may make this project the reference of its type: it has one, and is not its reference already. */
export function canBecomeReference(project: { id: string; projectType: string | null }, choice: ReferenceChoice): boolean {
	if (!choice.canChooseTypeReference) return false;
	const type = findProjectType(choice.projectTypes, project.projectType);
	if (type === null) return false;
	return !isReferenceOf(type, project.id);
}
