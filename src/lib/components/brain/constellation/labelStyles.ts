import { labelRoles, type LabelRole } from './labelChoice';

/** The layer the labels sit in: over the brain and under its controls. */
export const labelLayerClasses = 'pointer-events-none absolute inset-0 overflow-hidden';

const sharedClasses = 'absolute top-0 left-0 whitespace-nowrap opacity-0 transition-opacity duration-300 will-change-transform';
const areaClasses = 'cursor-pointer rounded bg-page px-2.5 py-1 font-display text-xs font-medium';

const roleClasses: Record<LabelRole, string> = {
	area: `${areaClasses} text-ink-muted hover:text-ink`,
	page: 'max-w-56 cursor-pointer truncate rounded-md bg-page px-2 py-0.5 text-xs text-ink hover:text-action',
	opened: 'max-w-64 truncate rounded-md border border-negative bg-page px-2 py-0.5 font-display text-sm text-negative'
};

const coreAreaClasses = `${areaClasses} text-negative hover:text-negative`;

/** The classes a label wears in its role; a core area's name is set in the signal colour, as its lobe is. */
export function labelClassesFor(role: LabelRole, isCoreArea: boolean): string {
	const isCoreAreaName = role === labelRoles.area && isCoreArea;
	return `${sharedClasses} ${isCoreAreaName ? coreAreaClasses : roleClasses[role]}`;
}
