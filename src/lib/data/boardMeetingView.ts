import { directorsOnMeeting, meetingStage, meetingStages, nameOfSeat, standingAgenda, type AgendaItem, type AgendaPurpose, type MeetingStage } from './boardroomMeeting';
import { agendaPurposeWords, type MeetingRecord } from './describeBoardroomMeeting';
import { paperViewsOfItem, type BoardPaperView } from './boardPaperViews';
import { itemBriefingViewOf, type ItemBriefingView } from './boardBriefViews';
import { itemRoomViewOf, type ItemRoomView } from './boardRoomViews';
import { heldPieceViewOf, ownClaudeViewOf, type HeldPieceView, type OwnClaudeView } from './boardSeatControlViews';
import { itemDecisionViewOf, type ItemDecisionView } from './boardDecisionViews';
import { itemActionsViewOf, type ItemActionsView } from './boardActionViews';
import { decisionRuleSentence } from './describeDecisionRule';
import { noMeetingDecisions, type DecisionRule } from './boardroomDecision';
import { ukMeetingTime } from './ukMeetingTime';

/** One item on the agenda as a meeting's page shows it, numbered as the directors' Claudes number it. */
export type BoardAgendaItemView = {
	id: string;
	number: number;
	title: string;
	purpose: AgendaPurpose;
	purposeWords: string;
	canRevise: boolean;
	canAddPaper: boolean;
	isAnyOtherBusiness: boolean;
	papers: BoardPaperView[];
	briefing: ItemBriefingView;
	room: ItemRoomView;
	held: HeldPieceView | null;
	decision: ItemDecisionView | null;
	actions: ItemActionsView;
};

/** One meeting as its own page shows it: when, who chairs it, who is on it, its agenda, each item's papers and room, and the reader's own Claude. */
export type BoardMeetingView = {
	id: string;
	when: string;
	stage: MeetingStage;
	chairName: string;
	calledByName: string;
	calledWhen: string;
	directorNames: string[];
	agenda: BoardAgendaItemView[];
	withdrawnTitles: string[];
	ownClaude: OwnClaudeView | null;
	decisionRule: DecisionRule;
	decisionRuleWords: string;
};

function agendaItemView(record: MeetingRecord, item: AgendaItem, index: number, now: Date): BoardAgendaItemView {
	const stage = meetingStage(record.meeting, now);
	return {
		id: item.id,
		number: index + 1,
		title: item.title,
		purpose: item.purpose,
		purposeWords: agendaPurposeWords[item.purpose],
		canRevise: stage === meetingStages.called,
		canAddPaper: stage !== meetingStages.closed,
		isAnyOtherBusiness: item.isAnyOtherBusiness,
		papers: paperViewsOfItem(record, item.id),
		briefing: itemBriefingViewOf(record, item.id, now),
		room: itemRoomViewOf(record, item, now),
		held: heldPieceViewOf(record, item),
		decision: itemDecisionViewOf(record, item, now),
		actions: itemActionsViewOf(record, item, now)
	};
}

function withdrawnTitlesOf(items: AgendaItem[]): string[] {
	return items.filter((item) => item.withdrawnAt !== null).map((item) => item.title);
}

export function boardMeetingViewOf(record: MeetingRecord, now: Date): BoardMeetingView {
	const { meeting, directors } = record;
	const { ruleInForce } = record.decisions ?? noMeetingDecisions;
	const agenda = standingAgenda(record.items).map((item, index) => agendaItemView(record, item, index, now));
	return {
		id: meeting.id,
		when: ukMeetingTime(meeting.meetsAt),
		stage: meetingStage(meeting, now),
		chairName: nameOfSeat(directors, meeting.chairDirectorId),
		calledByName: nameOfSeat(directors, meeting.calledByDirectorId),
		calledWhen: ukMeetingTime(meeting.calledAt),
		directorNames: directorsOnMeeting(directors, meeting, now).map((director) => director.name),
		agenda,
		withdrawnTitles: withdrawnTitlesOf(record.items),
		ownClaude: ownClaudeViewOf(record, now),
		decisionRule: ruleInForce,
		decisionRuleWords: decisionRuleSentence(ruleInForce)
	};
}
