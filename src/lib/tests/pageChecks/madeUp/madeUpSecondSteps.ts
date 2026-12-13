import { madeUpStaffMember } from './madeUpStaffMember';
import { madeUpSessionId, madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';

const emailedSecondStep = { account_id: madeUpViewer.id, added_at: '2026-12-13T09:00:00Z' };
const thisSessionPassed = { session_id: madeUpSessionId, account_id: madeUpViewer.id, passed_at: '2026-12-13T09:05:00Z' };

/** The made-up person with no second step yet. */
export function withNoSecondStep(): MadeUpData {
	return madeUpTogether(madeUpStaffMember, {
		tables: { emailed_second_steps: [], emailed_second_step_passes: [] }
	});
}

/** The made-up person whose second step is an emailed code, signed in on a session that has not yet given it. */
export function withSecondStepToGive(): MadeUpData {
	return madeUpTogether(madeUpStaffMember, {
		tables: { emailed_second_steps: [emailedSecondStep], emailed_second_step_passes: [] }
	});
}

/** The made-up person whose second step is an emailed code, and this session has given it. */
export function withSecondStepGiven(): MadeUpData {
	return madeUpTogether(madeUpStaffMember, {
		tables: { emailed_second_steps: [emailedSecondStep], emailed_second_step_passes: [thisSessionPassed] }
	});
}
