import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

/** The press on the Approvals page, with the connector action it runs and how its form becomes that action's input. */
export const approverPresses = {
	setApprover: { actionName: 'set_record_approver', fieldsOf: (form) => typedFieldsOf(form, ['recordKind', 'approverRole']) }
} satisfies Record<string, BooksPressDefinition>;
