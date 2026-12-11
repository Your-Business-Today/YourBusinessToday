import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

/** The press that finalises a period from the Reports page, with the connector action it runs. */
export const finalisingPresses = {
	finalisePeriod: { actionName: 'finalise_period', fieldsOf: (form) => typedFieldsOf(form, ['periodKind', 'lastMonth']) }
} satisfies Record<string, BooksPressDefinition>;
