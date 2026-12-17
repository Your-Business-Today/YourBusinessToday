import { PeriodFieldNames } from '$lib/data/books/page/booksPeriodQuery';
import { declarationFieldName } from '$lib/data/books/hmrc/vatSubmission';
import { pressingWithHmrc } from './hmrcPress';
import { tickedFieldsOf, typedFieldsOf } from './pressFields';

const nothingOfItsOwn = () => ({});

/** The presses on the VAT page that call HMRC, each with the connector action it runs. */
export const hmrcPresses = {
	readObligations: pressingWithHmrc({ actionName: 'read_vat_obligations_from_hmrc', fieldsOf: nothingOfItsOwn }),
	readBalances: pressingWithHmrc({ actionName: 'read_vat_balances_from_hmrc', fieldsOf: nothingOfItsOwn }),
	sendReturn: pressingWithHmrc({
		actionName: 'send_vat_return_to_hmrc',
		fieldsOf: (form) => ({
			...typedFieldsOf(form, [PeriodFieldNames.start, PeriodFieldNames.end]),
			isDeclarationAgreed: false,
			...tickedFieldsOf(form, [declarationFieldName])
		})
	})
};
