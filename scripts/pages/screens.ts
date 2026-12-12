/** A screen a page is looked at on. */
export type Screen = { name: string; width: number; height: number };

export const screens: Screen[] = [
	{ name: 'desktop', width: 1280, height: 800 },
	{ name: 'phone', width: 390, height: 844 }
];
