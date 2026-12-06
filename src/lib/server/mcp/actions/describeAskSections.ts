import { messageLine } from './describeMessages';
import { subjectHeading } from './describeWaitingQuestions';
import { accountNameLookup } from '$lib/data/accountNames';
import { askKindOrder, defaultAskKind, type AskKind } from '$lib/data/askKind';
import type { WaitingQuestion } from '$lib/server/conversations/waitingQuestion';
import type { WaitingQuestions } from './waitingQuestionsFor';

export const askSectionHeadings: Record<AskKind, string> = {
	information: 'Information you need to give',
	setup: 'Things you need to set up'
};

/** The kind an ask was posted as; an ask from before kinds existed asks for information. */
export function askKindOf(question: WaitingQuestion): AskKind {
	return question.askKind ?? defaultAskKind;
}

export function asksOfKind(waiting: WaitingQuestions, kind: AskKind): WaitingQuestion[] {
	return waiting.questions.filter((question) => askKindOf(question) === kind);
}

/** Information and setup, each a section of its own across every project, longest waiting first. */
export function askSections(waiting: WaitingQuestions, viewerId: string): string[] {
	return askKindOrder.flatMap((kind) => askSection(waiting, kind, viewerId));
}

/** One kind of ask as a section, each under the goal or task it was asked on; nothing when none is of that kind. */
export function askSection(waiting: WaitingQuestions, kind: AskKind, viewerId: string): string[] {
	const asks = asksOfKind(waiting, kind);
	if (asks.length === 0) return [];
	const nameOf = accountNameLookup(waiting.askers);
	const blocks = asks.flatMap((question) => {
		const authorName = nameOf(question.authorAccountId);
		return [subjectHeading(question), messageLine({ ...question, authorName }, viewerId)];
	});
	return [`## ${askSectionHeadings[kind]} (${asks.length})`, ...blocks, ''];
}
