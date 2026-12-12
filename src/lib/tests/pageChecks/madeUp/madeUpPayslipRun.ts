import { madeUpStaffRecordId } from './madeUpStaffRegister';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import { staffPayHolding } from './madeUpStaffPayRun';

const versionId = '55555555-5555-4555-8555-666666666666';

const approval = { version_id: versionId, approved_at: '2026-11-26T10:00:00Z' };

const p60 = {
	id: '55555555-5555-4555-8555-777777777777',
	staff_member_id: madeUpStaffRecordId,
	kind: 'p60',
	title: 'P60 for 2025 to 2026',
	filename: 'p60-2026.pdf',
	byte_count: 48213,
	recorded_at: '2026-05-20T09:00:00Z',
	storage_path: 'made-up/p60-2026.pdf',
	expires_at: '2026-05-20T11:00:00Z',
	added_at: '2026-05-20T09:00:00Z'
};

/** The made-up organisation's November pay: approved, so Priya has a payslip and a P60 on her record; or no pay at all. */
export function payslipsHolding(isApproved: boolean): MadeUpData {
	const pay = staffPayHolding(isApproved);
	const tables = {
		...pay.tables,
		staff_pay_approvals: isApproved ? [approval] : [],
		staff_documents: isApproved ? [p60] : [],
		staff_payslip_files: [],
		staff_payslip_notices: []
	};
	return madeUpTogether(pay, { tables });
}
