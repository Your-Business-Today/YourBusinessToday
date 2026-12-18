/** Orders two archived dates earliest first, with a blank date after every dated one. */
export function datedFirst(first: string, second: string): number {
	if (first === second) return 0;
	if (first === '') return 1;
	if (second === '') return -1;
	return first.localeCompare(second);
}
