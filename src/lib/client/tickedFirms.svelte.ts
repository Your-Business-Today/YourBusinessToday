import { SvelteSet } from 'svelte/reactivity';

/** The firms a person has ticked on a list, by company number, to act on them all at once. */
export class TickedFirms {
	#companyNumbers = new SvelteSet<string>();

	isTicked(companyNumber: string): boolean {
		return this.#companyNumbers.has(companyNumber);
	}

	toggle(companyNumber: string): void {
		const wasTicked = this.#companyNumbers.delete(companyNumber);
		if (!wasTicked) this.#companyNumbers.add(companyNumber);
	}

	/** The firms of those shown that are ticked, in the order shown, so a tick on a firm filtered away is never acted on. */
	tickedOf(shown: string[]): string[] {
		return shown.filter((companyNumber) => this.#companyNumbers.has(companyNumber));
	}

	tickAll(shown: string[]): void {
		for (const companyNumber of shown) this.#companyNumbers.add(companyNumber);
	}

	clear(): void {
		this.#companyNumbers.clear();
	}
}
