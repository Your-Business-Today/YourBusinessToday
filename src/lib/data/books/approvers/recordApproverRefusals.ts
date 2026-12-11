import { approverRoles, choosableRecordKinds } from './recordApprovers';

/** Why a change to who approves a kind of record was refused, each naming the field and what it takes. */
export const recordApproverRefusals = {
	kindNotChoosable: `recordKind is one of ${choosableRecordKinds.join(', ')}. A pay run always needs a director and cannot be changed.`,
	roleNotKnown: `approverRole is one of ${approverRoles.join(', ')}.`,
	notAManager: 'Only a manager of the organisation, or staff, chooses who approves its records.'
} as const;
