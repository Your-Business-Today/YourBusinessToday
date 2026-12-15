import { PeriodFieldNames } from '$lib/data/books/page/booksPeriodQuery';
import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

/** The press on the VAT returns page, with the connector action it runs and how its form becomes its input. */
export const vatReturnPresses = {
	markFiled: { actionName: 'mark_vat_return_filed', fieldsOf: (form) => typedFieldsOf(form, [PeriodFieldNames.start, PeriodFieldNames.end]) }
} satisfies Record<string, BooksPressDefinition>;
