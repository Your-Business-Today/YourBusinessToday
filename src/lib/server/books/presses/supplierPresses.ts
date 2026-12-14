import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

const supplierSettings = ['group', 'email'];
export const billFieldNames = ['reference', 'dueOn', 'fileUrl'];
const cisRegistrationFields = ['uniqueTaxpayerReference', 'verificationNumber', 'deductionStatus', 'verifiedOn'];

const supplierOf = (params: Partial<Record<string, string>>) => ({ supplierId: params.supplierId ?? '' });
const expenseOf = (form: FormData) => ({ expenseId: String(form.get('expenseId') ?? '') });

/** Each press on the supplier pages, with the connector action it runs and how its form becomes that action's input. */
export const supplierPresses = {
	addSupplier: { actionName: 'add_supplier', fieldsOf: (form) => typedFieldsOf(form, ['name', ...supplierSettings]) },
	changeSupplier: { actionName: 'change_supplier', fieldsOf: (form, params) => ({ ...supplierOf(params), ...typedFieldsOf(form, supplierSettings), email: String(form.get('email') ?? '') }) },
	keepBill: { actionName: 'keep_bill', fieldsOf: (form) => ({ ...expenseOf(form), ...typedFieldsOf(form, billFieldNames) }) },
	keepCisSubcontractor: { actionName: 'keep_cis_subcontractor', fieldsOf: (form, params) => ({ ...supplierOf(params), ...typedFieldsOf(form, cisRegistrationFields) }) }
} satisfies Record<string, BooksPressDefinition>;
