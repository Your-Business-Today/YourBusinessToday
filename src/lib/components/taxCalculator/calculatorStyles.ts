export const widgetCardClasses = 'flex min-w-0 flex-col gap-4 rounded-md border border-line bg-surface p-6 sm:p-7';

export const fieldLabelClasses = 'text-sm font-medium text-ink';

export const helperTextClasses = 'text-sm text-ink-subtle';

export const fieldControlClasses =
	'min-h-12 min-w-0 rounded-md border border-line bg-page text-ink outline-none transition ';

export const fieldSelectClasses = `${fieldControlClasses} w-full px-4`;

export const disclosureClasses = 'group rounded-md border border-line px-4 py-3 text-sm text-ink-muted';

export const disclosureSummaryClasses =
	'flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink';

export const outlineButtonClasses = `inline-flex min-h-11 items-center justify-center gap-2 rounded border
	border-line px-5 font-display text-sm text-ink transition hover:border-action hover:text-action`;

export const choiceTileClasses = `relative flex min-h-12 cursor-pointer items-center gap-3 rounded-md border
	border-line bg-page px-4 py-3 text-sm transition hover:border-line-strong
	has-[:checked]:border-action has-[:checked]:bg-information-ground`;
