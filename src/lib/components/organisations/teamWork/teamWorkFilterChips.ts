import { internalStatusLabels } from '$lib/data/internalStatus';
import { everyJob as noFilter, jobsShownBy, nobodyAssigned, type TeamWorkFilter, type TeamWorkFilterField } from '$lib/data/teamWorkFilter';
import { taskStatusOrder, doneTaskStatus } from '$lib/data/taskStatus';
import { projectStandingLabels, projectStandingOrder } from '$lib/data/projectStanding';
import type { TeamPerson } from '$lib/data/teamPeople';
import type { TeamWorkItem } from '$lib/data/organisationTeamWork';

/** One choice in the filter bar: what it says, how many jobs it would show, and the filter once it is pressed. */
export type FilterChip = { key: string; label: string; title: string; count: number; isSelected: boolean; nextFilter: TeamWorkFilter };

export type FilterChipGroup = { label: string; chips: FilterChip[] };

type Choice = { value: string; label: string; title: string };

const openStatuses = taskStatusOrder.filter((status) => status !== doneTaskStatus);
const fewestProductsWorthFiltering = 2;

const standingChoices: Choice[] = projectStandingOrder.map((standing) => {
	const label = projectStandingLabels[standing];
	return { value: standing, label, title: `Open jobs on products that are ${label.toLowerCase()}` };
});

const statusChoices: Choice[] = openStatuses.map((status) => {
	const label = internalStatusLabels[status];
	return { value: status, label, title: `Open jobs marked ${label}` };
});

/** The jobs the filter bar works from: the tab's, which its counts are of, and every tab's, which its choices come from. */
export type FilterSource = { tabJobs: TeamWorkItem[]; everyJob: TeamWorkItem[]; people: TeamPerson[]; viewerId: string };

/**
 * The filter bar's groups: whether their products are active, on hold or closed, who has the jobs, their product, where they stand,
 * each choice counting the tab's jobs it would show. Only the people and products of the jobs standing as asked are offered.
 */
export function teamWorkFilterChips(source: FilterSource, filter: TeamWorkFilter): FilterChipGroup[] {
	const chipsFor = (field: TeamWorkFilterField, choices: Choice[]) => choices.map((choice) => chipOf(source.tabJobs, filter, field, choice));
	const jobsStandingAsAsked = jobsShownBy(source.everyJob, { ...noFilter, standing: filter.standing });
	const productChoices = productChoicesOf(jobsStandingAsAsked);
	const standings = { label: 'Projects', chips: chipsFor('standing', standingChoices).map(withProductCleared) };
	const assigned = { label: 'Next move', chips: chipsFor('assignedTo', assigneeChoicesOf({ ...source, everyJob: jobsStandingAsAsked })) };
	const products = { label: 'Product', chips: chipsFor('productId', productChoices) };
	const statuses = { label: 'Status', chips: chipsFor('status', statusChoices) };
	const isProductWorthFiltering = productChoices.length >= fewestProductsWorthFiltering;
	return isProductWorthFiltering ? [standings, assigned, products, statuses] : [standings, assigned, statuses];
}

/** Moving between active, on hold and closed lets go of the product picked, which the new choice may not offer. */
function withProductCleared(chip: FilterChip): FilterChip {
	return { ...chip, nextFilter: { ...chip.nextFilter, productId: null } };
}

function chipOf(items: TeamWorkItem[], filter: TeamWorkFilter, field: TeamWorkFilterField, choice: Choice): FilterChip {
	const isSelected = filter[field] === choice.value;
	const count = jobsShownBy(items, { ...filter, [field]: choice.value }).length;
	const nextFilter = { ...filter, [field]: isSelected ? null : choice.value };
	return { key: `${field}-${choice.value}`, label: choice.label, title: choice.title, count, isSelected, nextFilter };
}

function assigneeChoicesOf({ everyJob, people, viewerId }: FilterSource): Choice[] {
	const movingIds = new Set(everyJob.flatMap((item) => item.nextActionIds));
	const others = people.filter((person) => person.id !== viewerId && movingIds.has(person.id));
	const viewerChoice = { value: viewerId, label: 'My move', title: 'Open jobs whose next move is yours' };
	const otherChoices = others.map((person) => ({ value: person.id, label: person.name, title: `Open jobs whose next move is ${person.name}'s` }));
	const nobodyChoice = { value: nobodyAssigned, label: 'Nobody', title: 'Open jobs nobody has taken yet' };
	return [viewerChoice, ...otherChoices, nobodyChoice];
}

function productChoicesOf(items: TeamWorkItem[]): Choice[] {
	const productNames = new Map(items.map((item) => [item.productId, item.productName]));
	const choices = [...productNames].map(([value, label]) => ({ value, label, title: `Open jobs on ${label}` }));
	return choices.sort((first, second) => first.label.localeCompare(second.label));
}
