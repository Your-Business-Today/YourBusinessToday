/** Scene chrome sits top-left, under the title band: the top-right corner belongs to the toolbar. */
export const sceneHudPosition = 'absolute top-4 left-4 z-10';

/** Pointer hints only make sense with a mouse, and on a phone they would sit under the brain strip. */
export const sceneHintPosition =
	'pointer-events-none absolute bottom-16 left-1/2 hidden -translate-x-1/2 lg:block';

export const sceneHudPillClass =
	'rounded border border-line bg-page px-3 py-1 text-ink-muted transition hover:border-line-strong hover:text-ink';
