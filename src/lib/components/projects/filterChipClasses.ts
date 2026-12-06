export function filterChipClasses(isSelected: boolean): string {
	return `rounded border px-3 py-1 font-display text-xs whitespace-nowrap transition ${
		isSelected
			? 'border-positive bg-positive-ground text-positive'
			: 'border-line text-ink-subtle hover:border-line-strong hover:text-ink'
	}`;
}
