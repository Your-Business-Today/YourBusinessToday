import { accountsFolderIconPaths } from './accountsFolderIcons';

/** The side bar's icons: stroke paths on a 24 by 24 grid, redrawn square cut from Lucide's, one per page or folder they stand for. */
export const navigationIconPaths = {
	...accountsFolderIconPaths,
	bookOpen: [
		'M12 7v14',
		'M3 18h-1v-1V4v-1h1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5h1v1v13v1h-1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z'
	],
	brain: [
		'M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z',
		'M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z',
		'M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4',
		'M17.599 6.5a3 3 0 0 0 .399-1.375',
		'M6.003 5.125A3 3 0 0 0 6.401 6.5',
		'M3.477 10.896a4 4 0 0 1 .585-.396',
		'M19.938 10.5a4 4 0 0 1 .585.396',
		'M6 18a4 4 0 0 1-1.967-.516',
		'M19.967 17.484A4 4 0 0 1 18 18'
	],
	building: [
		'M6 22V4v-2h2h8h2v2v18Z',
		'M6 12H4h-2v2v6v2h2h2',
		'M18 9h2h2v2v9v2h-2h-2',
		'M10 6h4',
		'M10 10h4',
		'M10 14h4',
		'M10 18h4'
	],
	chartColumn: ['M3 3v16v2h2h16', 'M18 17V9', 'M13 17V5', 'M8 17v-3'],
	creditCard: ['M4 5h16h2v2v10v2h-2h-16h-2v-2v-10v-2h2z', 'M2 10L22 10'],
	compass: ['m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z', 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0'],
	fileText: ['M15 2H6h-2v2v16v2h2h12h2v-2V7Z', 'M14 2v4v2h2h4', 'M10 9H8', 'M16 13H8', 'M16 17H8'],
	folderKanban: [
		'M4 20h16h2v-2V8v-2h-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4h-2v2v13c0 1.1.9 2 2 2Z',
		'M8 10v4',
		'M12 10v2',
		'M16 10v6'
	],
	handshake: [
		'm11 17 2 2a1 1 0 1 0 3-3',
		'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
		'm21 3 1 11h-2',
		'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
		'M3 4h8'
	],
	house: [
		'M15 21v-8v-1h-1h-4h-1v1v8',
		'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9v2h-2H5h-2v-2z'
	],
	layoutDashboard: [
		'M4 3h5h1v1v7v1h-1h-5h-1v-1v-7v-1h1z',
		'M15 3h5h1v1v3v1h-1h-5h-1v-1v-3v-1h1z',
		'M15 12h5h1v1v7v1h-1h-5h-1v-1v-7v-1h1z',
		'M4 16h5h1v1v3v1h-1h-5h-1v-1v-3v-1h1z'
	],
	lightbulb: ['M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5', 'M9 18h6', 'M10 22h4'],
	listChecks: ['m3 17 2 2 4-4', 'm3 7 2 2 4-4', 'M13 6h8', 'M13 12h8', 'M13 18h8'],
	messagesSquare: ['M14 9v2h-2H6l-4 4V4v-2h2h8h2v2z', 'M18 9h2h2v2v11l-4-4h-6h-2v-2v-1'],
	network: [
		'M17 16h4h1v1v4v1h-1h-4h-1v-1v-4v-1h1z',
		'M3 16h4h1v1v4v1h-1h-4h-1v-1v-4v-1h1z',
		'M10 2h4h1v1v4v1h-1h-4h-1v-1v-4v-1h1z',
		'M5 16v-3v-1h1h12h1v1v3',
		'M12 12V8'
	],
	plug: ['M12 22v-5', 'M9 8V2', 'M15 8V2', 'M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z'],
	poundSterling: ['M18 7c0-5.333-8-5.333-8 0', 'M10 7v14', 'M6 21h12', 'M6 13h10'],
	presentation: ['M2 3h20', 'M21 3v11v2h-2H5h-2v-2V3', 'm7 21 5-5 5 5'],
	receipt: [
		'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z',
		'M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8',
		'M12 17.5v-11'
	],
	swatchBook: [
		'M11 17a4 4 0 0 1-8 0V5v-2h2h4h2v2Z',
		'M16.7 13H19h2v2v4v2h-2H7',
		'M 7 17h.01',
		'm11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8'
	],
	trophy: [
		'M6 9H4.5a2.5 2.5 0 0 1 0-5H6',
		'M18 9h1.5a2.5 2.5 0 0 0 0-5H18',
		'M4 22h16',
		'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22',
		'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22',
		'M18 2H6v7a6 6 0 0 0 12 0V2Z'
	],
	target: ['M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0', 'M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0', 'M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0'],
	users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75']
};

export type NavigationIconKind = keyof typeof navigationIconPaths;
