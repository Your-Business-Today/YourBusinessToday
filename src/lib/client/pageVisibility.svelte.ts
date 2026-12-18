/** Whether the page is on screen, as one live signal shared by every scene. */
class PageVisibility {
	#isHidden = $state(false);

	constructor() {
		if (typeof document === 'undefined') return;
		this.#isHidden = document.hidden;
		document.addEventListener('visibilitychange', () => (this.#isHidden = document.hidden));
	}

	get isHidden(): boolean {
		return this.#isHidden;
	}
}

export const pageVisibility = new PageVisibility();
