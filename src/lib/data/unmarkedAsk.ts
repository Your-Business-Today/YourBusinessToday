import { listedInWords } from './listedInWords';

/** Someone on the project a message could ask something of: their account id, name and email. */
type Askable = { id: string; name: string; email: string };

/** Who wrote the message, who it waits on if anyone, and who is on the project. */
export type AskContext<Person extends Askable> = { people: Person[]; writerId: string; waitingOnId: string | null };

const questionMark = '?';
const wordBoundary = '[^\\p{L}\\p{N}]';

/**
 * The people a message asks something of by name without waiting on them: it holds a question and
 * names them, by their full name or their first name, and they are neither its writer nor the one
 * it waits on. A question that names someone and is not marked as waiting on them is nobody's, so
 * its poster is warned rather than refused.
 */
export function peopleAskedWithoutWaiting<Person extends Askable>(body: string, context: AskContext<Person>): Person[] {
	if (!body.includes(questionMark)) return [];
	const { people, writerId, waitingOnId } = context;
	const isLeftUnmarked = (person: Person) => person.id !== writerId && person.id !== waitingOnId;
	return people.filter((person) => isLeftUnmarked(person) && isNamedIn(body, person));
}

/** The warning a poster is given about the people their question names but does not wait on, or nothing. */
export function unmarkedAskWarning(people: Askable[]): string {
	if (people.length === 0) return '';
	const names = listedInWords(people.map((person) => person.name));
	return (
		`It asks something and names ${names}, but it does not wait on them, so it is on nobody’s list. ` +
		'If it is a question for them, post it again waiting on them, one message for each person.'
	);
}

function isNamedIn(body: string, person: Askable): boolean {
	const [firstName] = person.name.trim().split(/\s+/);
	return [person.name, firstName].some((name) => isWholeWordIn(body, name));
}

function isWholeWordIn(body: string, name: string): boolean {
	const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const pattern = new RegExp(`(^|${wordBoundary})${escaped}($|${wordBoundary})`, 'iu');
	return pattern.test(body);
}

