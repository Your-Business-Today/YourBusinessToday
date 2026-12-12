import type { AllowanceOverride } from '$lib/data/staff/leave/leaveBalance';
import type { LeaveRequest } from '$lib/data/staff/leave/leaveRequest';
import type { DayPart, LeaveDecision } from '$lib/data/staff/leave/leaveRules';
import type { LeaveSettings } from '$lib/data/staff/leave/leaveSettings';

type Row = Record<string, unknown>;

export function parseLeaveSettings(row: Row): LeaveSettings {
	return {
		leaveYearStartMonth: Number(row.leave_year_start_month),
		leaveYearStartDay: Number(row.leave_year_start_day),
		fullTimeAllowanceDays: Number(row.full_time_allowance_days),
		areBankHolidaysIncluded: row.are_bank_holidays_included === true,
		mostDaysCarriedOver: Number(row.most_days_carried_over)
	};
}

export function leaveSettingsRow(organisationId: string, settings: LeaveSettings, setBy: string): Row {
	return {
		organisation_id: organisationId,
		leave_year_start_month: settings.leaveYearStartMonth,
		leave_year_start_day: settings.leaveYearStartDay,
		full_time_allowance_days: settings.fullTimeAllowanceDays,
		are_bank_holidays_included: settings.areBankHolidaysIncluded,
		most_days_carried_over: settings.mostDaysCarriedOver,
		set_by: setBy
	};
}

export function parseAllowanceOverride(row: Row): AllowanceOverride {
	return {
		leaveYearStart: String(row.leave_year_start),
		allowanceDays: Number(row.allowance_days),
		reason: String(row.reason),
		setAt: String(row.set_at)
	};
}

/** A request from its row and the latest decision on it, if any. */
export function parseLeaveRequest(row: Row, decision: Row | undefined): LeaveRequest {
	return {
		id: String(row.id),
		staffMemberId: String(row.staff_member_id),
		firstDay: String(row.first_day),
		lastDay: String(row.last_day),
		dayPart: row.day_part as DayPart,
		daysCounted: Number(row.days_counted),
		note: String(row.note ?? ''),
		requestedAt: String(row.requested_at),
		standing: decision === undefined ? 'waiting' : (decision.decision as LeaveDecision),
		decisionReason: decision === undefined ? '' : String(decision.reason ?? ''),
		decidedAt: decision === undefined ? null : String(decision.decided_at)
	};
}
