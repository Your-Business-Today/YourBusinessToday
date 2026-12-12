export const leaveTables = {
	settings: 'staff_leave_settings',
	allowances: 'staff_leave_allowances',
	requests: 'staff_leave_requests',
	decisions: 'staff_leave_decisions'
} as const;

export const leaveSettingsColumns =
	'leave_year_start_month, leave_year_start_day, full_time_allowance_days, are_bank_holidays_included, most_days_carried_over';

export const allowanceColumns = 'staff_member_id, leave_year_start, allowance_days, reason, set_at';

export const requestColumns = 'id, staff_member_id, first_day, last_day, day_part, days_counted, note, requested_at';

export const decisionColumns = 'leave_request_id, decision, reason, decided_at';
