import { formatBritishDate } from '../britishDate';
import type { ContextItem } from '../prospectContext/contextItem';
import type { PickedFirmDirector } from '../pickedProspects/pickedFirmDirector';

/** One director as the card and a Claude read them: their role, since when, and what we hold on them. */
export function describeDirector({ name, role, appointedOn, held }: PickedFirmDirector): string {
	const since = appointedOn === null ? '' : ` since ${formatBritishDate(appointedOn)}`;
	const roleSaid = role === '' ? 'director' : role;
	if (held === null) return `${name}, ${roleSaid}${since}: not on the People register yet`;
	const headline = held.headline === null ? '' : `, ${held.headline}`;
	return `${name}, ${roleSaid}${since}${headline}: ${held.connectionCount} connection(s) kept (person ${held.personId})`;
}

/** The firm's directors as a Claude reads them. */
export function describePeople(people: PickedFirmDirector[]): string {
	if (people.length === 0) return 'Its directors: none listed; find them with search_officers.';
	return ['Its directors:', ...people.map((person) => `- ${describeDirector(person)}`)].join('\n');
}

function contextLine(item: ContextItem): string {
	const unread = item.readAt === null ? ' [not read yet]' : '';
	const file = item.filename === null ? '' : ` (file ${item.filename}, context ${item.id})`;
	return `- ${formatBritishDate(item.addedAt)}, ${item.kind}${unread}: ${item.body}${file}`;
}

/** What was added to the firm, the items no Claude has read marked, as a Claude reads them. */
export function describeContext(items: ContextItem[]): string {
	if (items.length === 0) return 'Added by hand: nothing yet.';
	return ['Added by hand (links are kept as links and never fetched):', ...items.map(contextLine)].join('\n');
}
