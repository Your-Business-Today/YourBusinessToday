import { classesForButton } from './buttonClasses';

export const inputClasses =
	'rounded border border-line-strong bg-surface px-3 py-2 text-ink placeholder:text-ink-faint outline-none';

export const fieldClasses = inputClasses;

export const selectClasses = `${inputClasses} appearance-none`;

export const primaryButtonClasses = classesForButton({ look: 'primary', size: 'small', isDestructive: false, isIconOnly: false });

export const confirmButtonClasses = classesForButton({ look: 'secondary', size: 'small', isDestructive: false, isIconOnly: false });

export const quietButtonClasses = classesForButton({ look: 'ghost', size: 'small', isDestructive: false, isIconOnly: false });

export const dangerButtonClasses = classesForButton({ look: 'secondary', size: 'small', isDestructive: true, isIconOnly: false });

export const panelClasses = 'flex flex-col gap-4 rounded-md border border-line bg-surface p-6';
