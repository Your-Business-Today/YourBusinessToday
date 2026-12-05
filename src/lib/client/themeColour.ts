/**
 * A theme token as the colour it resolves to at the element. A token's own
 * value may be light-dark(), which only the page can settle, so the colour is
 * read off a hidden probe painted with it.
 */
export function themeColourAt(element: Element, token: string): string {
	const probe = document.createElement('span');
	probe.hidden = true;
	probe.setAttribute('style', `color: var(${token})`);
	element.appendChild(probe);
	const { color } = getComputedStyle(probe);
	probe.remove();
	return color;
}
