import { agendaKey, agendaKinds, type AgendaItem } from './agendaItem';
import { isBugTitle } from '$lib/data/developmentKind';
import type { SaidToYou } from '$lib/server/saidToYou/saidToYouRecord';

/** What was said to the person and not yet seen, as things the agent raises: one for each goal or task. */
export function agendaFromSaid(said: SaidToYou[]): AgendaItem[] {
	return said.map(saidItem);
}

function saidItem(entry: SaidToYou): AgendaItem {
	return {
		key: agendaKey(agendaKinds.said, entry.subjectId),
		kind: agendaKinds.said,
		isBug: isBugTitle(entry.subjectTitle),
		projectId: entry.projectId,
		projectName: entry.projectName,
		subjectKind: entry.subjectKind,
		subjectId: entry.subjectId,
		subjectTitle: entry.subjectTitle,
		ask: entry.body,
		askedById: entry.authorAccountId,
		since: entry.createdAt,
		goal: null,
		taskPriority: null,
		storyPoints: null
	};
}
