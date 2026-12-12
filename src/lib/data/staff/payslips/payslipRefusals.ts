import { payslipLimits as limits, payslipFileTypes } from './payslipRules';

/** Why a payslip is refused, each naming its field or the rule it breaks. */
export const payslipRefusals = {
	notYours: 'Only the person themselves and a sitting director read a payslip.',
	notADirector: 'Only a sitting director keeps a payslip file or tells people their payslips are ready.',
	staffMemberId: 'staffMemberId is the person on the register, as list_staff gives it; leave it out for your own payslips.',
	noRecord: 'You are not on this organisation’s staff register, so you have no payslips here.',
	payPeriodId: 'payPeriodId is the id of a pay period, as list_payslips gives it.',
	noSuchPayslip: 'There is no approved payslip for that person in that pay period.',
	notApproved: 'That pay period has no approved figures yet, so no payslip is ready.',
	filename: `filename is required, at most ${limits.filename} characters.`,
	mimeType: `mimeType must be ${payslipFileTypes.join(' or ')}.`,
	tooLarge: `A payslip file is at most ${limits.largestFileBytes / 1048576} MB.`,
	fileId: 'fileId is the id of a payslip file, as grant_payslip_upload gives it.',
	noSuchFile: 'No payslip file of that id is kept for that person in that pay period.'
} as const;
