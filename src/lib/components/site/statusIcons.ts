export type StatusIconKind = 'done' | 'caution' | 'error' | 'information';

const circle = 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z';

/** Solid shapes on the 24 grid, each with its mark cut out by the even-odd rule: done, caution, error and information. */
export const statusIconPaths: Record<StatusIconKind, string> = {
	done: `${circle} M7 12.2l1.4-1.4 2.4 2.4 4.8-4.8 1.4 1.4-6.2 6.2z`,
	caution: 'M12 2l11 19H1z M11 8.5h2v6.5h-2z M11 16.5h2v2h-2z',
	error:
		'M8 2h8l6 6v8l-6 6H8l-6-6V8z M8.5 7.1l3.5 3.5 3.5-3.5 1.4 1.4-3.5 3.5 3.5 3.5-1.4 1.4-3.5-3.5-3.5 3.5-1.4-1.4 3.5-3.5-3.5-3.5z',
	information: `${circle} M11 10h2v7h-2z M11 6.5h2v2h-2z`
};
