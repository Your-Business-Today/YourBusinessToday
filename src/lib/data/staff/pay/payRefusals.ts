import { payLimits as limits, payReportTypes } from './payRules';

/** Why pay is refused, each naming its field or the rule it breaks. */
export const payRefusals = {
	notADirector: 'Only a sitting director files, approves and reads staff pay.',
	payPeriodId: 'payPeriodId is the id of a pay period, as list_pay_periods gives it.',
	noSuchPeriod: 'No pay period of that id is kept for this organisation.',
	periodTaken: 'A pay period with those days is already open: file its figures there.',
	payDayBeforeStart: 'payDay cannot be before firstDay.',
	lines: `lines is a list of one to ${limits.mostLinesInAFiling} people's figures.`,
	staffMemberId: 'Each line names staffMemberId, the person on the register, as list_staff gives it.',
	figure: (name: string) => `${name} is an amount in pounds and pence, up to ${limits.largestAmount}; only paye and net may be below 0.`,
	note: `note is at most ${limits.note} characters.`,
	notOnRegister: (staffMemberId: string) => `${staffMemberId} is not on this organisation's staff register.`,
	twice: (fullName: string) => `${fullName} has more than one line; give each person once.`,
	netOff: (fullName: string, expected: number) =>
		`${fullName}'s net should be ${expected.toFixed(2)}: gross less PAYE, NI, pension, student loan and other deductions.`,
	versionId: 'versionId is the id of a filing, as read_pay_period gives it.',
	noSuchVersion: 'No filing of that id is on this pay period.',
	notLatest: 'Only the latest filing of a period can be approved. A newer one has been filed since.',
	alreadyApproved: 'That filing is already approved. File a correction as a new version.',
	filename: `filename is required, at most ${limits.filename} characters.`,
	mimeType: `mimeType must be one of ${payReportTypes.join(', ')}.`,
	tooLarge: `A payroll report is at most ${limits.largestReportBytes / 1048576} MB.`,
	reportId: 'reportId is the id of a payroll report, as read_pay_period gives it.',
	noSuchReport: 'No payroll report of that id is kept on this pay period.'
} as const;
