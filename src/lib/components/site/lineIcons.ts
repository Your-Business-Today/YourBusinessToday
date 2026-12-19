import { controlIconPaths, type ControlIconKind } from './controlIcons';
import { navigationIconPaths, type NavigationIconKind } from './navigationIcons';

export type LineIconKind =
	| NavigationIconKind
	| ControlIconKind
	| 'arrow'
	| 'briefcase'
	| 'calendar'
	| 'check'
	| 'externalLink'
	| 'globe'
	| 'inbox'
	| 'mail'
	| 'mute'
	| 'newspaper'
	| 'pause'
	| 'phone'
	| 'play'
	| 'refresh'
	| 'rocket'
	| 'route'
	| 'selector'
	| 'shield'
	| 'sound'
	| 'star';

/** The square cut set: stroke paths on a 24 by 24 grid, square ends and mitred joins, straight edges wherever the thing is not round. */
export const lineIconPaths: Record<LineIconKind, string[]> = {
	...navigationIconPaths,
	...controlIconPaths,
	arrow: ['M5 12h14', 'm12 5 7 7-7 7'],
	star: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'],
	newspaper: [
		'M15 18h-5',
		'M18 14h-8',
		'M4 22h16h2v-2V4v-2h-2H8h-2v2v16a2 2 0 0 1-4 0v-9v-2h2h2',
		'M10 6h8v4h-8V6Z'
	],
	briefcase: [
		'M16 20V4v-2h-2h-4h-2v2v16',
		'M4 6h16h2v2v10v2h-2H4h-2v-2V8v-2h2z'
	],
	calendar: [
		'M8 2v4',
		'M16 2v4',
		'M5 4h14h2v2v14v2h-2H5h-2v-2V6v-2h2z',
		'M3 10h18'
	],
	check: ['M21.8 10A10 10 0 1 1 17 3.34', 'm9 11 3 3L22 4'],
	externalLink: ['M15 3h6v6', 'M10 14 21 3', 'M18 13v6v2h-2H5h-2v-2V8v-2h2h6'],
	globe: ['M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0', 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20', 'M2 12h20'],
	inbox: [
		'M22 12h-6l-2 3h-4l-2-3H2',
		'M5.45 5.11 2 12v6v2h2h16h2v-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z'
	],
	mail: ['M4 4h16h2v2v12v2h-2H4h-2v-2V6v-2h2z', 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'],
	mute: ['M11 5 6 9H2v6h4l5 4z', 'm22 9-6 6', 'm16 9 6 6'],
	pause: ['M8 5v14', 'M16 5v14'],
	phone: [
		'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'
	],
	play: ['M7 4.5v15l12-7.5z'],
	refresh: [
		'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8',
		'M21 3v5h-5',
		'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16',
		'M8 16H3v5'
	],
	rocket: [
		'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z',
		'm12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z',
		'M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0',
		'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5'
	],
	route: ['M3 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0', 'M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15', 'M15 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0'],
	selector: ['m7 15 5 5 5-5', 'm7 9 5-5 5 5'],
	shield: [
		'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6v-1h1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5h1v1z',
		'm9 12 2 2 4-4'
	],
	sound: ['M11 5 6 9H2v6h4l5 4z', 'M15.54 8.46a5 5 0 0 1 0 7.07', 'M19.07 4.93a10 10 0 0 1 0 14.14']
};
