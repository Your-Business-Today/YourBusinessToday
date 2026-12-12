import type { SupabaseClient } from '@supabase/supabase-js';
import { checkNamedFields, checkRequiredWords, isWholeNumberWithin } from '$lib/data/fieldChecks';
import { isChoiceOf } from '$lib/data/choiceOf';
import { payLimits as limits, payReportTypes } from '$lib/data/staff/pay/payRules';
import { payRefusals as refusals } from '$lib/data/staff/pay/payRefusals';
import { safeStorageFilename } from '$lib/server/storage/safeStorageFilename';
import { signUploadLink } from '$lib/server/storage/signUploadLink';
import type { StaffKeeper } from '../staffRegisterView';
import { openPayRegister } from './payReach';
import { payPeriodGiven } from './payPeriodGiven';
import { payReportsBucket, payTables } from './payStorage';

/** The link a payroll report is sent to, and the id it is recorded under once it arrives; or why not. */
export type PayReportGrant = { reportId: string; uploadUrl: string } | { refusal: string };

type ReportGiven = { filename: string; mimeType: string; byteCount: number };

const uploadLinkLifetimeMilliseconds = 2 * 60 * 60 * 1000;

function validateReport(input: Record<string, unknown>): ReportGiven | string {
	const checked = checkNamedFields(input, ['filename', 'mimeType', 'byteCount'], {
		filename: (value) => checkRequiredWords(value, limits.filename, refusals.filename),
		mimeType: (value) => (typeof value === 'string' && isChoiceOf(payReportTypes, value) ? { value } : { refusal: refusals.mimeType }),
		byteCount: (value) => {
			const byteCount = typeof value === 'string' ? Number(value) : value;
			return isWholeNumberWithin(byteCount, 1, limits.largestReportBytes) ? { value: byteCount } : { refusal: refusals.tooLarge };
		}
	});
	if (typeof checked === 'string') return checked;
	return checked as ReportGiven;
}

/** A director describes the payroll report a period's figures came from, and is given the one link its file is sent to. */
export async function grantPayReport(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<PayReportGrant> {
	const view = await openPayRegister(supabase, keeper);
	if (view === null) return { refusal: refusals.notADirector };
	const period = await payPeriodGiven(supabase, keeper.organisationId, input);
	if (typeof period === 'string') return { refusal: period };
	const given = validateReport(input);
	if (typeof given === 'string') return { refusal: given };
	const reportId = crypto.randomUUID();
	const storagePath = `${keeper.organisationId}/${period.id}/${reportId}/${safeStorageFilename(given.filename)}`;
	const { error } = await supabase.from(payTables.reports).insert({
		id: reportId,
		pay_period_id: period.id,
		filename: given.filename,
		mime_type: given.mimeType,
		storage_path: storagePath,
		expires_at: new Date(Date.now() + uploadLinkLifetimeMilliseconds).toISOString(),
		added_by: keeper.accountId
	});
	if (error) throw error;
	return { reportId, uploadUrl: await signUploadLink(supabase, payReportsBucket, storagePath) };
}
