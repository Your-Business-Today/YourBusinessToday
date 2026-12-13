export type FreeHelpKey = 'cisGuide' | 'moneyHelper' | 'taxAid';

export type FreeHelp = { key: FreeHelpKey; url: string };

/** Free, independent places to turn, linked from Who to call. */
export const freeHelp: FreeHelp[] = [
	{
		key: 'cisGuide',
		url: 'https://www.gov.uk/what-is-the-construction-industry-scheme'
	},
	{ key: 'moneyHelper', url: 'https://www.moneyhelper.org.uk' },
	{ key: 'taxAid', url: 'https://www.taxaid.org.uk' }
];
