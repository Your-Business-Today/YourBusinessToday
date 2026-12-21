import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { departments } from './department';
import { canDepartmentAutocomplete, withRaiserAutocomplete } from './autocompleteStanding';

const isStaff = true;
const isNotStaff = false;
const unsetSeed: { autocomplete?: boolean | null } = {};
const insuranceSeed = { autocomplete: true, department: departments.administration };

/** Every place the site shows autocomplete, each behind the staff-alone flag its page loads with isStaffMember. */
const placesShowingAutocomplete = [
	{ place: 'the goal page’s Autocomplete panel', file: 'src/routes/projects/[projectId]/goals/[goalId]/+page.svelte', guard: '{#if data.canSeeAutocomplete}' },
	{ place: 'the task page’s autocomplete fact and its Change press', file: 'src/lib/components/projects/TaskFactsPanel.svelte', guard: '{#if canSeeAutocomplete}' },
	{ place: 'the Autocomplete… item in a task card’s menu', file: 'src/lib/components/projects/TaskCardActions.svelte', guard: '{#if actions.canSeeAutocomplete}' },
	{ place: 'the Not autocomplete chip on a task card', file: 'src/lib/components/projects/TaskCardFooter.svelte', guard: 'canSeeAutocomplete && !isAutocomplete' },
	{ place: 'the Autocomplete button in the projects header', file: 'src/lib/components/projects/ProjectsPageHeader.svelte', guard: '{#if canSeeAutocomplete}' }
];

/** Every door that reads or changes autocomplete, each refusing anyone who is not staff. */
const doorsToAutocomplete = [
	{ door: 'the register at /projects/autocomplete', file: 'src/routes/projects/autocomplete/+page.server.ts', guard: 'requireStaff(' },
	{ door: 'the task and goal forms', file: 'src/lib/server/autocomplete/setAutocompleteFromForm.ts', guard: 'if (!isStaff)' },
	{ door: 'the connector’s autocomplete actions', file: 'src/lib/server/mcp/actions/autocompleteActions.ts', guard: 'if (!caller.isStaff)' }
];

describe('autocomplete is staff’s alone, because it is how staff schedule builds', () => {
	it.each(placesShowingAutocomplete)('$place is shown to staff alone', ({ file, guard }) => {
		expect(readFileSync(file, 'utf8')).toContain(guard);
	});

	it.each(doorsToAutocomplete)('$door refuses anyone who is not staff', ({ file, guard }) => {
		expect(readFileSync(file, 'utf8')).toContain(guard);
	});
});

describe('withRaiserAutocomplete', () => {
	it('starts a task raised by someone who is not staff off', () => {
		expect(withRaiserAutocomplete({ autocomplete: true }, isNotStaff).autocomplete).toBe(false);
		expect(withRaiserAutocomplete(unsetSeed, isNotStaff).autocomplete).toBe(false);
	});

	it('keeps the setting a staff member raised it with', () => {
		expect(withRaiserAutocomplete({ autocomplete: true }, isStaff).autocomplete).toBe(true);
		expect(withRaiserAutocomplete(unsetSeed, isStaff).autocomplete).toBeUndefined();
	});

	it('starts an administration, sales or marketing task off, even for staff', () => {
		expect(withRaiserAutocomplete(insuranceSeed, isStaff).autocomplete).toBe(false);
	});
});

describe('canDepartmentAutocomplete', () => {
	it('lets only a development task be on or follow its goal', () => {
		expect(canDepartmentAutocomplete(true, departments.development)).toBe(true);
		expect(canDepartmentAutocomplete(true, departments.sales)).toBe(false);
		expect(canDepartmentAutocomplete(null, departments.marketing)).toBe(false);
		expect(canDepartmentAutocomplete(true, departments.infrastructure)).toBe(false);
		expect(canDepartmentAutocomplete(false, departments.administration)).toBe(true);
	});
});
