import { invalidateAll } from '$app/navigation';
import type { BackgroundRun } from '$lib/data/backgroundRuns/backgroundRun';

const pollMilliseconds = 3000;

/**
 * Follows a run started in the background: starts from what the page loaded, reads the run's address every few seconds while it runs,
 * and reloads the page once when it ends, so what the run wrote shows.
 */
export class BackgroundRunWatch {
	private polled = $state<{ run: BackgroundRun | null; loaded: BackgroundRun | null } | null>(null);
	private readonly loaded: () => BackgroundRun | null;

	constructor(address: () => string, loaded: () => BackgroundRun | null) {
		this.loaded = loaded;
		$effect(() => {
			if (!this.isRunning) return;
			const runAddress = address();
			const timer = setInterval(() => this.readAgain(runAddress), pollMilliseconds);
			return () => clearInterval(timer);
		});
	}

	/** The newest reading: the one polled since the page last loaded, else the page's own. */
	get run(): BackgroundRun | null {
		const loadedNow = this.loaded();
		const polled = this.polled;
		if (polled === null || polled.loaded !== loadedNow) return loadedNow;
		return polled.run;
	}

	/** Whether the run is still going, as last read. */
	get isRunning(): boolean {
		const run = this.run;
		return run !== null && run.isRunning;
	}

	private async readAgain(address: string): Promise<void> {
		const answer = await fetch(address);
		if (!answer.ok) return;
		const run = (await answer.json()) as BackgroundRun | null;
		this.polled = { run, loaded: this.loaded() };
		if (run !== null && !run.isRunning) await invalidateAll();
	}
}
