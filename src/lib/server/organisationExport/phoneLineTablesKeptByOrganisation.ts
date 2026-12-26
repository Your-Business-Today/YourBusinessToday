/** The tables of a company's phone lines that carry its organisation column: the lines, who answers them, and the minutes that pay for their receptionist. */
export const phoneLineTablesKeptByOrganisation = ['phone_lines', 'phone_line_receptionists', 'receptionist_minute_entries'];

/** The tables kept under a company's phone lines, each reached through its line: who calls go to, the calls, and what was sent about them. */
export const tablesKeptUnderAPhoneLine = [
	'phone_line_put_throughs',
	'phone_line_team_mailboxes',
	'phone_line_calls',
	'phone_line_agent_calls',
	'phone_line_messages',
	'phone_line_pass_ons',
	'phone_line_closures',
	'phone_line_agent_pushes',
	'phone_line_client_confirmations',
	'phone_line_call_alerts',
	'phone_line_call_outs',
	'phone_line_call_out_engineers',
	'phone_line_caller_texts'
];
