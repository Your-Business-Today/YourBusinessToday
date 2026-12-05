/** One thing that happened to a company or a person, as a Changes list shows it: the day, what it was, and the sentence. */
export type RecordedChange = { key: string; happenedOn: string; label: string; sentence: string };

/** Newest first; a change with no day known goes last. */
export function newestFirst(changes: RecordedChange[]): RecordedChange[] {
	return [...changes].sort((first, second) => second.happenedOn.localeCompare(first.happenedOn));
}
