/** A goal or task whose words a person can mark seen. */
export type SeenSubject = { subjectKind: 'goal' | 'task'; subjectId: string };

const keySeparator = ':';
const subjectKinds: SeenSubject['subjectKind'][] = ['goal', 'task'];

/** The one word a page form carries for a subject: its kind and id, such as task:…. */
export function seenSubjectKey(subject: SeenSubject): string {
	return `${subject.subjectKind}${keySeparator}${subject.subjectId}`;
}

/** The subject a form's word names, or null when it names none. */
export function parseSeenSubjectKey(key: string): SeenSubject | null {
	const [kind, subjectId] = key.split(keySeparator);
	const subjectKind = subjectKinds.find((known) => known === kind);
	if (subjectKind === undefined || subjectId === undefined || subjectId === '') return null;
	return { subjectKind, subjectId };
}
