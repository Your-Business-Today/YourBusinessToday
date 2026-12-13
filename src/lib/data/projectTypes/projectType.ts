/** The types the code names by key; every other fact of a type, its name and its reference project, is its row. */
export const projectTypeKeys = {
	customerPortal: 'customer_portal'
} as const;

export type ProjectTypeKey = string;

/** A kind of product, and the project whose copy wins when two products of the kind disagree. */
export type ProjectType = {
	key: ProjectTypeKey;
	name: string;
	referenceProjectId: string | null;
	referenceProjectName: string;
};

export const noProjectType = null;

export function findProjectType(types: ProjectType[], key: string | null): ProjectType | null {
	if (key === null) return null;
	return types.find((type) => type.key === key) ?? null;
}

export function isReferenceOf(type: ProjectType, projectId: string): boolean {
	return type.referenceProjectId === projectId;
}

/** The name of the project's type, or null for a project with none. */
export function projectTypeNameOf(types: ProjectType[], project: { projectType: string | null }): string | null {
	const type = findProjectType(types, project.projectType);
	return type === null ? null : type.name;
}
