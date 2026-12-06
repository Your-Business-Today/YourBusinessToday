import { classesForButton } from '$lib/components/site/buttonClasses';

export const workspaceWidthClasses = 'mx-auto w-full max-w-7xl px-4 sm:px-6';

export const workspaceBodyClasses = `${workspaceWidthClasses} flex flex-col gap-4 py-4 sm:py-6`;

export const dashboardGridClasses =
	'grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_24rem]';

export const paneToolbarClasses = 'flex flex-wrap items-center justify-end gap-3';

export const panelButtonClasses = classesForButton({ look: 'secondary', size: 'small', isDestructive: false, isIconOnly: false });

export const headerButtonClasses = panelButtonClasses;

export const headerPrimaryButtonClasses = classesForButton({ look: 'primary', size: 'small', isDestructive: false, isIconOnly: false });

export const headerDangerButtonClasses = classesForButton({ look: 'secondary', size: 'small', isDestructive: true, isIconOnly: false });

export const panelEmptyClasses = 'px-4 py-5 text-sm text-ink-subtle';

export const panelListClasses = 'flex flex-col divide-y divide-line';
