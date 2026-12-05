import { untrack } from 'svelte';
import { navigating, page } from '$app/state';
import type { NavigationTarget } from '@sveltejs/kit';

const feelsSlowAfterMilliseconds = 150;

/**
 * True only once a navigation has been in flight long enough to feel slow,
 * so quick hops never flash loading feedback. Create inside a component;
 * every instance tracks the same app-wide navigation state. SvelteKit abandons
 * a navigation that a refresh overtakes without ever clearing `navigating`, so a
 * page redrawn under a navigation is taken as the end of it.
 */
export class SlowNavigation {
	isActive = $state(false);
	private destinationAlreadyDrawn = $state.raw<NavigationTarget | null>(null);

	constructor() {
		$effect(() => {
			void page.data;
			void page.url;
			this.destinationAlreadyDrawn = untrack(() => navigating.to);
		});
		$effect(() => {
			const destination = navigating.to;
			const isStillLoading = destination !== null && destination !== this.destinationAlreadyDrawn;
			if (!isStillLoading) {
				this.isActive = false;
				return;
			}
			const showTimer = setTimeout(() => (this.isActive = true), feelsSlowAfterMilliseconds);
			return () => clearTimeout(showTimer);
		});
	}
}
