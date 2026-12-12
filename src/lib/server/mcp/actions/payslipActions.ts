import type { McpAction } from '../actionTypes';
import { moduleAction, type ModuleActionDefinition } from '../organisationModuleGate';
import * as runs from './payslipRuns';
import * as schemas from './payslipSchemas';

export type PayslipActionDefinition = Omit<ModuleActionDefinition, 'area' | 'audience'>;

export function payslipAction(definition: PayslipActionDefinition): McpAction {
	return moduleAction('staff', { area: 'staff', audience: 'everyone', ...definition });
}

const readOnly = { isWrite: false };
const writes = { isWrite: true };

export const payslipActions: McpAction[] = [
	payslipAction({
		name: 'list_payslips',
		...readOnly,
		summary: 'list your own payslips, latest first, with your P60s and P45s; a sitting director may list anyone’s',
		inputSchema: schemas.personsPayslips,
		run: runs.showPayslips
	}),
	payslipAction({
		name: 'read_payslip',
		...readOnly,
		summary: 'read one payslip: gross, each deduction, net and the employer’s costs from the approved figures; your own, or anyone’s as a director',
		inputSchema: schemas.onePayslip,
		run: runs.showPayslip
	}),
	payslipAction({
		name: 'read_payslip_file',
		...readOnly,
		summary: 'a short link to the payslip PDF kept beside a payslip; your own, or anyone’s as a director',
		inputSchema: schemas.onePayslip,
		run: runs.fetchPayslipFile
	}),
	payslipAction({
		name: 'grant_payslip_upload',
		...writes,
		summary: 'describe the payslip PDF the payroll software made for one person and period, and get the one link to send it to; directors only',
		inputSchema: schemas.payslipFileGrant,
		run: runs.grantPayslipUpload
	}),
	payslipAction({
		name: 'record_payslip',
		...writes,
		summary: 'keep a payslip PDF once its file has arrived at the upload link; directors only',
		inputSchema: schemas.payslipFileArrival,
		run: runs.keepArrivedPayslip
	})
];
