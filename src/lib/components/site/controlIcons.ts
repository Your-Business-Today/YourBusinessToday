/** The icons that stand where a typed character once did: arrows, the cross, the chevrons, the menu, the bell and the search glass. */
export const controlIconPaths = {
	arrowRight: ['M5 12h14', 'm13 5 7 7-7 7'],
	arrowLeft: ['M19 12H5', 'm11 5-7 7 7 7'],
	arrowUp: ['M12 20V4', 'm5 11 7-7 7 7'],
	arrowDown: ['M12 4v16', 'm5 13 7 7 7-7'],
	arrowToTop: ['M5 4h14', 'M12 20V9', 'm6 14 6-6 6 6'],
	arrowUpRight: ['M7 17 17 7', 'M8 7h9v9'],
	bell: ['M6 17V10a6 6 0 0 1 12 0v7', 'M3.5 17h17', 'M10 20.5h4'],
	branch: ['M6 3v18', 'M18 9v3H6', 'M18 3a3 3 0 1 0 0 6a3 3 0 1 0 0-6z'],
	chevronDown: ['m6 9 6 6 6-6'],
	chevronLeft: ['m15 6-6 6 6 6'],
	chevronRight: ['m9 6 6 6-6 6'],
	close: ['M6 6l12 12', 'M18 6 6 18'],
	menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
	minus: ['M5 12h14'],
	plus: ['M12 5v14', 'M5 12h14'],
	tick: ['m4.5 12.5 5 5 10-11'],
	search: ['M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z', 'm15.5 15.5 5 5']
};

export type ControlIconKind = keyof typeof controlIconPaths;
