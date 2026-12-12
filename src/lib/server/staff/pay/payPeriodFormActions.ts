import { fail, type RequestEvent } from '@sveltejs/kit';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { staffKeeperFor } from '../staffKeeperFor';
import { leaveFormAnswer } from '../leave/leaveFormActions';
import { filePayFigures } from './filePayFigures';
import { approvePayFigures } from './approvePayFigures';
import { grantPayReport } from './grantPayReport';
import { recordPayReport } from './recordPayReport';
import { payFilingFormInput } from './payFormInput';
import { tellPayslipsReady } from '../payslips/tellPayslipsReady';
import { postPayJournal } from '../payBooks/postPayJournal';

type PeriodEvent = RequestEvent<{ organisationId: string; payPeriodId: string }>;

const badRequest = 400;

async function periodInput({ request, params }: PeriodEvent): Promise<Record<string, unknown>> {
	const input = Object.fromEntries(await request.formData());
	return { ...input, payPeriodId: params.payPeriodId };
}

function keeperOf({ locals, params }: PeriodEvent) {
	return staffKeeperFor(locals, params.organisationId);
}

/** The presses on a pay period's page: file its figures, approve them, keep its payroll report, tell people their payslips are ready and post it to the books. */
export const payPeriodFormActions = {
	fileFigures: async (event: PeriodEvent) => {
		const keeper = await keeperOf(event);
		const { request, params } = event;
		const input = payFilingFormInput(await request.formData());
		return leaveFormAnswer(await filePayFigures(supabaseServiceClient(), keeper, { ...input, payPeriodId: params.payPeriodId }));
	},
	approveFigures: async (event: PeriodEvent) => {
		const keeper = await keeperOf(event);
		return leaveFormAnswer(await approvePayFigures(supabaseServiceClient(), keeper, await periodInput(event)));
	},
	grantReport: async (event: PeriodEvent) => {
		const keeper = await keeperOf(event);
		const grant = await grantPayReport(supabaseServiceClient(), keeper, await periodInput(event));
		if ('refusal' in grant) return fail(badRequest, { message: grant.refusal });
		return grant;
	},
	recordReport: async (event: PeriodEvent) => {
		const keeper = await keeperOf(event);
		const refusal = await recordPayReport(supabaseServiceClient(), keeper, await periodInput(event));
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: 'The payroll report is kept on the period.' };
	},
	tellPayslips: async (event: PeriodEvent) => {
		const keeper = await keeperOf(event);
		return leaveFormAnswer(await tellPayslipsReady(supabaseServiceClient(), keeper, await periodInput(event)));
	},
	postToBooks: async (event: PeriodEvent) => {
		const keeper = await keeperOf(event);
		const posting = await postPayJournal(supabaseServiceClient(), keeper, await periodInput(event));
		if (!posting.isKept) return fail(badRequest, { booksRefusal: posting.refusal });
		return { message: posting.message };
	}
};
