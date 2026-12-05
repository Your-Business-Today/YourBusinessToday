const typingTags = ['INPUT', 'TEXTAREA', 'SELECT'];

/** Whether a key went to somewhere a person types, so a page's own key shortcuts leave it alone. */
export function isTypingTarget(target: EventTarget | null): boolean {
	if (!(target instanceof HTMLElement)) return false;
	return target.isContentEditable || typingTags.includes(target.tagName);
}
