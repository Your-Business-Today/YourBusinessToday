import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

const typedBillFields = ['service', 'payerOrganisationId', 'billedOn', 'amount', 'billReference'];
const typedBySource = { source: 'typed' };

/** Each press on the services register page, with the connector action it runs and how its form becomes that action's input. */
export const serviceCostPresses = {
	recordServiceCost: { actionName: 'record_service_cost', fieldsOf: (form) => ({ ...typedFieldsOf(form, typedBillFields), ...typedBySource }) },
	setServicePayer: { actionName: 'set_service_payer', fieldsOf: (form) => typedFieldsOf(form, ['service', 'payerOrganisationId']) }
} satisfies Record<string, BooksPressDefinition>;
