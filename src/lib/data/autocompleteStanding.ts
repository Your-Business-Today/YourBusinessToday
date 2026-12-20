import type { AutocompleteSetting } from './autocomplete';
import { defaultDepartment, isDevelopment, type Department } from './department';

/**
 * Autocomplete is how Your Business Today staff schedule builds, so it is staff's alone, everywhere:
 * someone who is not staff is never shown it, on the site or through the connector, and cannot change
 * it, on or off. The places it is shown and the doors that change it are listed in this file's test.
 */
export const staffOnlyAutocompleteRefusal = 'Autocomplete is how Your Business Today staff schedule builds, so only staff can change it.';

const nonStaffAutocomplete: AutocompleteSetting = false;

/** Only a development task is built, so only a development task may be autocomplete or follow a goal that is. */
export function canDepartmentAutocomplete(setting: AutocompleteSetting, department: Department): boolean {
	return isDevelopment(department) || setting === nonStaffAutocomplete;
}

type RaisedTask = { autocomplete?: AutocompleteSetting; department?: Department };

/**
 * A task raised by someone who is not staff starts off, set on the task, whatever it would have followed;
 * so does an infrastructure, administration, sales or marketing task, which a person does and nothing builds.
 */
export function withRaiserAutocomplete<Seed extends RaisedTask>(seed: Seed, isStaff: boolean): Seed {
	const isBuilt = isDevelopment(seed.department ?? defaultDepartment);
	if (isStaff && isBuilt) return seed;
	return { ...seed, autocomplete: nonStaffAutocomplete };
}
