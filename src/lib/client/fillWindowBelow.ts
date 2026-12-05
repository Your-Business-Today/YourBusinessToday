const wideEnoughToFit = '(min-width: 768px)';
const gapBelow = 16;
const shortestFit = 420;

/**
 * Sizes an element to reach from where it sits to the foot of the window on a wide screen, so what is inside it
 * scrolls in its own columns and the page does not. On a narrow screen the element keeps its natural height.
 */
export function fillWindowBelow(element: HTMLElement) {
	const wide = window.matchMedia(wideEnoughToFit);
	const fit = () => {
		const { style } = element;
		if (!wide.matches) return style.removeProperty('height');
		const box = element.getBoundingClientRect();
		const top = box.top + window.scrollY;
		style.height = `${Math.max(shortestFit, window.innerHeight - top - gapBelow)}px`;
	};
	const watcher = new ResizeObserver(fit);
	watcher.observe(document.body);
	window.addEventListener('resize', fit);
	fit();
	return {
		destroy() {
			watcher.disconnect();
			window.removeEventListener('resize', fit);
		}
	};
}
