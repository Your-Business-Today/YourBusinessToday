import { objectSchema, type McpAction } from '../actionTypes';
import { moduleAction, type ModuleActionDefinition } from '../organisationModuleGate';
import * as runs from './payRuns';
import * as schemas from './paySchemas';

const { organisationId, payFilingProperties, payPeriodField, payPeriodProperties, payReportProperties, payVersionField } = schemas;

type PayActionDefinition = Omit<ModuleActionDefinition, 'area' | 'audience'>;

function payAction(definition: PayActionDefinition): McpAction {
	return moduleAction('staff', { area: 'staff', audience: 'everyone', ...definition });
}

const readOnly = { isWrite: false };
const writes = { isWrite: true };

export const payActions: McpAction[] = [
	payAction({
		name: 'list_pay_periods',
		...readOnly,
		summary: 'list the staff pay periods, latest first, with whether each waits for figures, waits for approval or is approved; directors only',
		inputSchema: objectSchema({ organisationId }, ['organisationId']),
		run: runs.showPayPeriods
	}),
	payAction({
		name: 'read_pay_period',
		...readOnly,
		summary:
			"read one pay period: every filing of its figures with each person's gross, deductions, net and employer costs, and its payroll reports; directors only",
		inputSchema: schemas.onePayPeriod,
		run: runs.showPayPeriod
	}),
	payAction({
		name: 'open_pay_period',
		...writes,
		summary: 'open a staff pay period with its first, last and pay days, ready for its figures; directors only',
		inputSchema: objectSchema({ organisationId, ...payPeriodProperties }, ['organisationId', 'firstDay', 'lastDay', 'payDay']),
		run: runs.startPayPeriod
	}),
	payAction({
		name: 'file_pay_figures',
		...writes,
		summary: "file every person's pay figures for a period, read from the payroll report; a period already filed gets a new version; directors only",
		guidance:
			'Read the figures from the payroll report itself, never guess one. Keep the report on the period with grant_pay_report_upload and record_pay_report.',
		inputSchema: objectSchema({ organisationId, payPeriodId: payPeriodField, ...payFilingProperties }, ['organisationId', 'payPeriodId', 'lines']),
		run: runs.keepPayFigures
	}),
	payAction({
		name: 'approve_pay_figures',
		...writes,
		summary: 'approve the latest filing of a pay period; an approved filing is never changed; directors only',
		inputSchema: objectSchema({ organisationId, payPeriodId: payPeriodField, versionId: payVersionField }, [
			'organisationId',
			'payPeriodId',
			'versionId'
		]),
		run: runs.approveFigures
	}),
	payAction({
		name: 'grant_pay_report_upload',
		...writes,
		summary: 'describe the payroll report a pay period came from and get the link its file is sent to; directors only',
		guidance: 'Send the file to the link with one HTTP PUT whose content-type is the mimeType given, then call record_pay_report.',
		inputSchema: objectSchema({ organisationId, payPeriodId: payPeriodField, ...payReportProperties }, [
			'organisationId',
			'payPeriodId',
			'filename',
			'mimeType',
			'byteCount'
		]),
		run: runs.grantReportUpload
	}),
	payAction({
		name: 'record_pay_report',
		...writes,
		summary: 'keep a payroll report on its pay period once its file has been sent to the link grant_pay_report_upload gave; directors only',
		inputSchema: schemas.onePayReport,
		run: runs.keepArrivedReport
	}),
	payAction({
		name: 'read_pay_report',
		...readOnly,
		summary: "get a short-lived link to a pay period's payroll report; directors only",
		inputSchema: schemas.onePayReport,
		run: runs.fetchPayReport
	})
];
