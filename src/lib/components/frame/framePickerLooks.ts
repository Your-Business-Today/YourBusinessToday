/** How a picker is drawn: a field as wide as the side bar, or the last crumb of the top bar's trail, which sits on the band. */
export type FramePickerLook = 'field' | 'crumb';

type FramePickerClasses = {
	picker: string;
	toggle: string;
	caption: string;
	name: string;
	pickedName: string;
	emptyName: string;
	selector: string;
	list: string;
};

const fieldShape = 'flex w-full items-center gap-2 rounded border border-line-strong bg-surface px-3 py-2 text-left';
const fieldHover = 'transition hover:border-ink disabled:hover:border-line-strong';
const crumbShape = 'flex max-w-full items-center gap-1.5 rounded px-1.5 py-1.5 text-left';
const crumbHover = 'transition hover:bg-band-raised';

export const framePickerLooks: Record<FramePickerLook, FramePickerClasses> = {
	field: {
		picker: 'relative min-w-0',
		toggle: `${fieldShape} ${fieldHover}`,
		caption: 'text-xs text-ink-subtle',
		name: 'text-sm font-semibold',
		pickedName: 'text-ink',
		emptyName: 'text-ink-faint',
		selector: 'text-ink-faint',
		list: 'inset-x-0'
	},
	crumb: {
		picker: 'relative -ml-1 min-w-0',
		toggle: `${crumbShape} ${crumbHover}`,
		caption: 'sr-only',
		name: 'font-display text-sm font-semibold',
		pickedName: 'text-band-ink',
		emptyName: 'text-band-muted',
		selector: 'text-band-muted',
		list: 'left-0 w-72 max-w-[80vw]'
	}
};
