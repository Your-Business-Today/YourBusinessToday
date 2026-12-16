/** Where something sits on the page, in pixels from the page's top left corner. */
export type SeenBox = { left: number; top: number; right: number; bottom: number };

/**
 * One run of words a person can see, the box of each line it is drawn on, whether part of it is hidden with nothing
 * to say so, whether it stays put while the page scrolls beneath it, and whether the page sets it as code on purpose.
 */
export type SeenText = { words: string; lines: SeenBox[]; isCutOff: boolean; isPinned: boolean; isShownAsCode: boolean };

/** A number standing by itself on the page, and the words that say what it counts, blank when nothing does. */
export type SeenFigure = { figure: string; label: string };

/** One row of a table: its words, and the names of the things a person can do with it. */
export type SeenRow = { words: string; actions: string[] };

export type SeenControlKind = 'button' | 'link' | 'field';

/** Something a person can press or fill in, with the name it goes by, blank when it has none. */
export type SeenControl = { kind: SeenControlKind; name: string; markup: string };

/** A page as a person sees it at one width: its words, its figures, its rows and what it lets them do. */
export type PageAsSeen = {
	width: number;
	widthOfContent: number;
	texts: SeenText[];
	figures: SeenFigure[];
	rows: SeenRow[];
	controls: SeenControl[];
};
