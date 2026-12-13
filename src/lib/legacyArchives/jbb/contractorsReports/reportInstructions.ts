import { isWithin, keptDayOf, sentenceDayOf } from './reportDates';
import { needsAction, type ApprovedVariation } from './reportRegisters';
import { RequestKinds } from '../requests/requestWords';

type Fields = Record<string, string>;
type DatedLine = { day: string; line: string };

/** What the week's instructions are read from: the architect's instructions, the approvals and the RFIs. */
export type InstructionSources = { instructions: Fields[]; approved: ApprovedVariation[]; requests: Fields[] };

/** "Instructions and confirmations received this period", oldest first, as Section 1 closed with them. */
export function instructionLinesOf(sources: InstructionSources, periodStart: string, periodEnd: string): string[] {
	const inWeek = (day: string) => isWithin(day, periodStart, periodEnd);
	const dated = [...receivedOf(sources.instructions), ...approvalsOf(sources.approved), ...rfiLinesOf(sources.requests)];
	return dated
		.filter((item) => inWeek(item.day))
		.sort((first, second) => first.day.localeCompare(second.day))
		.map((item) => item.line);
}

function receivedOf(instructions: Fields[]): DatedLine[] {
	return instructions.map((fields) => {
		const day = keptDayOf(fields.ReceivedAt ?? '');
		const reference = (fields.InstructionRef ?? '').trim() || (fields.Reference ?? '');
		return { day, line: `${reference} — ${fields.Title ?? ''}, received on ${sentenceDayOf(day)}` };
	});
}

function approvalsOf(approved: ApprovedVariation[]): DatedLine[] {
	return approved.map((variation) => ({ day: variation.day, line: `${variation.name} — ${variation.title}, approved on ${sentenceDayOf(variation.day)}` }));
}

function rfiLinesOf(requests: Fields[]): DatedLine[] {
	const rfis = requests.filter((fields) => fields.Kind === RequestKinds.rfi && fields.Status !== needsAction);
	const named = (fields: Fields) => `${fields.Title ?? ''} (${fields.Reference ?? ''})`;
	const raised = rfis.map((fields) => {
		const day = keptDayOf(fields.IssuedAt || fields.RaisedAt || '');
		return { day, line: `${named(fields)} raised on ${sentenceDayOf(day)}` };
	});
	const closed = rfis
		.filter((fields) => (fields.ClosedAt ?? '') !== '')
		.map((fields) => {
			const day = keptDayOf(fields.ClosedAt ?? '');
			return { day, line: `${named(fields)} answered and closed on ${sentenceDayOf(day)}` };
		});
	return [...raised, ...closed];
}
