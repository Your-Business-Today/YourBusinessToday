import type { BooksPressDefinition } from './booksPress';
import { countedFieldsOf, typedFieldsOf, writtenFieldsOf } from './pressFields';

const writtenSettingNames = ['companyName', 'companyAddress', 'companyEmail', 'paymentInstructions', 'bankAccountName', 'bankAccountNumber', 'bankSortCode', 'invoicePrefix'];
const countedSettingNames = ['paymentTermsDays', 'financialYearStartMonth', 'nextInvoiceNumber'];

const accountOf = (form: FormData) => ({ accountId: String(form.get('accountId') ?? '') });
const costCentreOf = (form: FormData) => ({ costCentreId: String(form.get('costCentreId') ?? '') });

/** The project the cost centre is kept for as chosen, or left out when none is chosen so it is kept for no project. */
const projectOf = (form: FormData) => typedFieldsOf(form, ['projectId']);

/** Each press on the Chart and settings page, with the connector action it runs and how its form becomes that action's input. */
export const chartPresses = {
	addLedgerAccount: { actionName: 'create_ledger_account', fieldsOf: (form) => typedFieldsOf(form, ['code', 'name', 'accountType']) },
	renameLedgerAccount: { actionName: 'rename_ledger_account', fieldsOf: (form) => typedFieldsOf(form, ['accountCode', 'name']) },
	archiveLedgerAccount: { actionName: 'set_ledger_account_archived', fieldsOf: (form) => ({ ...accountOf(form), isArchived: true }) },
	restoreLedgerAccount: { actionName: 'set_ledger_account_archived', fieldsOf: (form) => ({ ...accountOf(form), isArchived: false }) },
	addCostCentre: { actionName: 'create_cost_centre', fieldsOf: (form) => typedFieldsOf(form, ['name']) },
	archiveCostCentre: { actionName: 'set_cost_centre_archived', fieldsOf: (form) => ({ ...costCentreOf(form), isArchived: true }) },
	restoreCostCentre: { actionName: 'set_cost_centre_archived', fieldsOf: (form) => ({ ...costCentreOf(form), isArchived: false }) },
	setCostCentreProject: { actionName: 'set_cost_centre_project', fieldsOf: (form) => ({ ...costCentreOf(form), ...projectOf(form) }) },
	changeBooksSettings: {
		actionName: 'change_books_settings',
		fieldsOf: (form) => ({ ...writtenFieldsOf(form, writtenSettingNames), ...countedFieldsOf(form, countedSettingNames) })
	}
} satisfies Record<string, BooksPressDefinition>;
