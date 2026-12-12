import type { SeenControl, SeenControlKind } from './pageAsSeen';

const controlsByKind: Record<SeenControlKind, string> = {
	button: 'button, [role="button"], summary, input[type="submit"], input[type="button"]',
	link: 'a[href]',
	field: 'input:not([type="hidden"]):not([type="submit"]):not([type="button"]), select, textarea'
};
const everyControl = Object.values(controlsByKind).join(', ');
const longestMarkupShown = 120;

/** Everything on the page a person can press or fill in. */
export function controlsOnPage(): SeenControl[] {
	const kinds = Object.keys(controlsByKind) as SeenControlKind[];
	return kinds.flatMap((kind) => controlsOf(document.body, kind));
}

/** The names of what a person can do inside one part of the page. */
export function actionNamesWithin(part: Element): string[] {
	return [...part.querySelectorAll(everyControl)].filter(isOnShow).map(nameOf);
}

function controlsOf(part: Element, kind: SeenControlKind): SeenControl[] {
	const controls = [...part.querySelectorAll(controlsByKind[kind])].filter(isOnShow);
	return controls.map((control) => ({ kind, name: nameOf(control), markup: control.outerHTML.slice(0, longestMarkupShown) }));
}

function isOnShow(control: Element): boolean {
	const { width, height } = control.getBoundingClientRect();
	return width > 0 && height > 0 && control.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
}

/** The name a control goes by: the one it is given, else its own words, else its label, its picture's or its title. */
function nameOf(control: Element): string {
	const candidates = [
		control.getAttribute('aria-label'),
		wordsOfEvery(control.getAttribute('aria-labelledby')),
		control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement
			? labelWordsOf(control)
			: control.textContent,
		control.querySelector('img[alt]')?.getAttribute('alt'),
		control.querySelector('svg title')?.textContent,
		control.getAttribute('title'),
		control instanceof HTMLInputElement ? control.value : null
	];
	const name = candidates.map((candidate) => (candidate ?? '').replace(/\s+/g, ' ').trim()).find((candidate) => candidate !== '');
	return name ?? '';
}

function wordsOfEvery(ids: string | null): string {
	if (ids === null) return '';
	return ids
		.split(/\s+/)
		.map((id) => document.getElementById(id)?.textContent ?? '')
		.join(' ');
}

function labelWordsOf(field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string {
	const labels = [...(field.labels ?? [])];
	return labels.map((label) => label.textContent ?? '').join(' ');
}
