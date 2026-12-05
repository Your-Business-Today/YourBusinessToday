/** Scrolls a row of a list into view when it becomes the open one, so stepping with the arrows never loses it. */
export function showWhenOpen(element: HTMLElement, isOpen: boolean) {
	const reveal = (isShown: boolean) => isShown && element.scrollIntoView({ block: 'nearest' });
	reveal(isOpen);
	return { update: reveal };
}
