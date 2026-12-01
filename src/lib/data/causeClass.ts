/** One class of cause a project's bugs are sorted by, from the project's own list. */
export type CauseClass = { id: string; projectId: string; name: string; description: string };

/** The limits of a cause class, as project_cause_classes holds them (migration 0297). */
export const causeClassLimits = { name: 60, description: 500 } as const;

export const causeClassRefusals = {
	nameMissing: 'A cause class needs a name.',
	nameTooLong: `A cause class's name is at most ${causeClassLimits.name} characters.`,
	descriptionTooLong: `A cause class's description is at most ${causeClassLimits.description} characters.`,
	nameTaken: 'The project already has a cause class of that name.',
	notABug: 'Only a bug carries a cause class: its title starts "FIX:".'
} as const;

export function parseCauseClass(row: Record<string, unknown>): CauseClass {
	return {
		id: row.id as string,
		projectId: row.project_id as string,
		name: row.name as string,
		description: (row.description as string) ?? ''
	};
}

/** Why a new class cannot be added as written, or null when it can. */
export function validateNewCauseClass(name: string, description: string, classes: CauseClass[]): string | null {
	if (name === '') return causeClassRefusals.nameMissing;
	if (name.length > causeClassLimits.name) return causeClassRefusals.nameTooLong;
	if (description.length > causeClassLimits.description) return causeClassRefusals.descriptionTooLong;
	if (causeClassNamed(classes, name) !== null) return causeClassRefusals.nameTaken;
	return null;
}

/** The class of the list with that name, whatever its case, or null when none has it. */
export function causeClassNamed(classes: CauseClass[], name: string): CauseClass | null {
	const wanted = name.trim().toLowerCase();
	return classes.find((causeClass) => causeClass.name.toLowerCase() === wanted) ?? null;
}

/** The refusal when a name is not on the project's list, naming the classes it has. */
export function unknownCauseClassRefusal(name: string, classes: CauseClass[]): string {
	if (classes.length === 0) return `The project has no cause classes yet; add "${name}" with add_cause_class first.`;
	const names = classes.map((causeClass) => causeClass.name).join(', ');
	return `"${name}" is not one of the project's cause classes: ${names}.`;
}
