import { madeUpStaffMember } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';

const accountHolderProfile = { id: madeUpViewer.id, is_admin: false, is_staff: false, is_restricted: false, display_name: 'Sam Carter' };
const noSecondStep = { emailed_second_steps: [], emailed_second_step_passes: [] };

/** An account holder, not staff, with no second step yet, who must add one before anything else. */
export function withNoSecondStep(): MadeUpData {
	return madeUpTogether(madeUpStaffMember, { tables: { ...noSecondStep, profiles: [accountHolderProfile] } });
}

/** An account holder, not staff, whose second step is an emailed code, and this session has given it. */
export function withAccountHolderSignedIn(): MadeUpData {
	return madeUpTogether(madeUpStaffMember, { tables: { profiles: [accountHolderProfile] } });
}

/** The made-up person whose second step is an emailed code, signed in on a session that has not yet given it. */
export function withSecondStepToGive(): MadeUpData {
	const { emailed_second_steps } = madeUpStaffMember.tables;
	return madeUpTogether(madeUpStaffMember, { tables: { emailed_second_steps, emailed_second_step_passes: [] } });
}

/** The made-up person whose second step is an emailed code, and this session has given it. */
export function withSecondStepGiven(): MadeUpData {
	return madeUpStaffMember;
}
