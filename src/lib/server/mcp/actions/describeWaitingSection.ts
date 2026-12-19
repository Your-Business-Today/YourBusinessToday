import { askSection } from './describeAskSections';
import { assignedSection, followUpSection, namedSection, unnamedAccountNotice } from './describeOwedTasks';
import { describeInputWaiting } from './describeInputWaiting';
import { describeTasklessGoals } from './describeTasklessGoals';
import { describeTodos } from './describeTodos';
import { describeSaidToYou } from './describeSaidToYou';
import { nothingWaiting } from './describeWaitingQuestions';
import type { WaitingSection } from './waitingSections';

export const yourTodosHeading = 'Your to-dos';

/** One section of what waits on a person, as list_waiting_on_me words it. */
export function describeWaitingSection(section: WaitingSection, viewerId: string): string[] {
	switch (section.kind) {
		case 'tasklessGoals':
			return describeTasklessGoals(section.goals);
		case 'asks':
			return askSection(section.waiting, section.askKind, viewerId);
		case 'nothingAsked':
			return [nothingWaiting, ''];
		case 'saidToYou':
			return describeSaidToYou(section.said);
		case 'documentInput':
			return describeInputWaiting(section.inputs);
		case 'todos':
			return [`## ${yourTodosHeading}`, ...describeTodos(section.todos), ''];
		case 'assigned':
			return assignedSection(section.owed);
		case 'followUps':
			return followUpSection(section.owed);
		case 'named':
			return namedSection(section.owed);
		case 'unnamedAccount':
			return [unnamedAccountNotice];
	}
}

export function describeWaitingSections(sections: WaitingSection[], viewerId: string): string[] {
	return sections.flatMap((section) => describeWaitingSection(section, viewerId));
}
