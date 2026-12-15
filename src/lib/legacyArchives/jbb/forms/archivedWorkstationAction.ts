import { keptDayOf } from '../labour/labourFigures';
import type { RegisterPill } from './registerPill';
import { keepsEveryRow, type RegisterFilter } from './registerFilters';

const openState = '0';
const statePills: Record<string, RegisterPill> = {
	'0': { label: 'Open', tone: 'warning' },
	'1': { label: 'Fixed', tone: 'positive' },
	'2': { label: 'Accepted', tone: 'neutral' }
};

/** One NO from a workstation assessment, and what was done about it. */
export type ArchivedWorkstationAction = {
	actionId: string;
	submissionId: string;
	personName: string;
	workstation: string;
	action: string;
	isOpen: boolean;
	standing: RegisterPill;
	note: string;
	resolvedByEmail: string;
	raisedOn: string;
	raisedAt: string;
};

/** An action from its archived row. */
export function archivedWorkstationActionOf(fields: Record<string, string>): ArchivedWorkstationAction {
	const state = fields.State ?? openState;
	return {
		actionId: fields.WorkstationActionId ?? '',
		submissionId: fields.FormSubmissionId ?? '',
		personName: fields.PersonName ?? '',
		workstation: fields.Workstation ?? '',
		action: fields.Action ?? '',
		isOpen: state === openState,
		standing: statePills[state] ?? statePills[openState],
		note: fields.Note ?? '',
		resolvedByEmail: fields.ResolvedByEmail ?? '',
		raisedOn: keptDayOf(fields.RaisedAt),
		raisedAt: fields.RaisedAt ?? ''
	};
}

/** The queue's chips as the portal had them: open first, then fixed or accepted, then everything. */
export const workstationFilters: RegisterFilter<ArchivedWorkstationAction>[] = [
	{ key: 'open', label: 'Open', keeps: (action) => action.isOpen, isCounted: true },
	{ key: 'closed', label: 'Fixed or accepted', keeps: (action) => !action.isOpen, isCounted: false },
	{ key: 'all', label: 'Everything', keeps: keepsEveryRow, isCounted: false }
];

/** The queue's order: open actions first, each part newest first. */
export function inQueueOrder(one: ArchivedWorkstationAction, other: ArchivedWorkstationAction): number {
	const byOpen = Number(other.isOpen) - Number(one.isOpen);
	if (byOpen !== 0) return byOpen;
	return other.raisedAt.localeCompare(one.raisedAt);
}
