import { approverRoles, choosableRecordKinds } from '$lib/data/books/approvers/recordApprovers';

export const recordKindField = {
	type: 'string',
	enum: choosableRecordKinds,
	description: 'The kind of record: invoice or bill. A pay run always needs a director and is not chosen'
};

export const approverRoleField = {
	type: 'string',
	enum: approverRoles,
	description: 'Who must approve it: nobody (no approval), manager (any manager of the organisation) or director (any sitting director)'
};
