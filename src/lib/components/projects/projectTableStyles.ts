export type TableColumn = { label: string; isWideOnly?: boolean };

const tableClasses =
	'grid divide-y divide-line overflow-hidden rounded-md border border-line bg-surface';

const rowClasses = 'col-span-full grid grid-cols-subgrid items-center gap-x-3 px-3 sm:px-4';

/** Every column but the project's name and its progress bar is as wide as its widest badge, so nothing runs into the column beside it. */
export const projectTableClasses = `${tableClasses} grid-cols-[auto_minmax(0,1fr)_auto] md:grid-cols-[auto_minmax(0,1fr)_auto_auto_12rem_auto] xl:grid-cols-[auto_minmax(0,1fr)_auto_auto_auto_auto_12rem_auto]`;

export const projectHeaderClasses = `${rowClasses} hidden bg-page py-2 font-display text-xs text-ink-faint md:grid`;

export const projectRowClasses = `${rowClasses} cursor-pointer py-2.5 transition hover:bg-page`;

export const wideScreenOnlyClasses = 'hidden xl:block';

/** An organisation's name is shown whole up to a width, and truncated with its full name on hover past it. */
/** The owner's name is truncated past a width, with the full name on hover. */
export const ownerCellClasses = 'hidden max-w-44 truncate text-xs text-ink-subtle md:block';

export const organisationCellClasses = 'hidden max-w-56 xl:block';

export const projectNumberClasses = 'min-w-6 text-right font-display text-sm tabular-nums text-ink-subtle';

export const projectNameClasses = 'truncate font-display text-sm font-medium text-ink transition hover:text-action';

export const projectColumns: TableColumn[] = [
	{ label: '#' },
	{ label: 'Project' },
	{ label: 'Owner' },
	{ label: 'Organisation', isWideOnly: true },
	{ label: 'Kit', isWideOnly: true },
	{ label: 'Status' },
	{ label: 'Progress' },
	{ label: '' }
];
