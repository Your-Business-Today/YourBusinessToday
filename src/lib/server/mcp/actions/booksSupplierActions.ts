import { describeSupplierRegister, describeSupplierWithBills } from '$lib/data/books/suppliers/describeSuppliers';
import { readNewSupplier, changedSettingsOf } from '$lib/data/books/suppliers/supplierInput';
import { findSuppliersWithBills, readSupplierWithBills } from '$lib/server/books/suppliers/supplierBills';
import { addSupplier, changeSupplier, findSupplier } from '$lib/server/books/suppliers/suppliers';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { supplierEmailField, supplierGroupField, supplierIdField } from '$lib/server/books/suppliers/supplierActionFields';
import { supplierLimits } from '$lib/data/books/suppliers/supplierRules';
import { booksBillActions } from './booksBillActions';
import { booksStatementActions } from './booksStatementActions';
import { booksCisRegistrationActions } from './booksCisRegistrationActions';
import { booksServiceCostActions } from './booksServiceCostActions';
import { booksCisDeductionActions } from './booksCisDeductionActions';
import { booksCisReturnActions } from './booksCisReturnActions';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

const nameField = { ...textField('The supplier as its bills name it'), maxLength: supplierLimits.longestName };

const keepOnlyWhatTheyGave = 'Add or change a supplier only as the person says, in their words; never fill in an email they did not give.';

async function described(caller: McpCaller, organisation: Organisation, supplierId: string): Promise<string> {
	const supplier = await readSupplierWithBills(caller.supabase, organisation.id, supplierId);
	return supplier === null ? '' : describeSupplierWithBills(supplier);
}

async function runAdd(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation) {
	const supplier = readNewSupplier(input);
	refuseWhen(typeof supplier === 'string' ? supplier : null);
	const added = await addSupplier(caller.supabase, organisation.id, supplier as Exclude<typeof supplier, string>);
	return `Put ${added.name} on ${organisation.name}'s register. ${await described(caller, organisation, added.id)}`;
}

async function runChange(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation) {
	const supplier = await findSupplier(caller.supabase, organisation.id, input.supplierId);
	const changes = changedSettingsOf(input, supplier);
	refuseWhen(typeof changes === 'string' ? changes : null);
	await changeSupplier(caller.supabase, { ...supplier, ...(changes as object) }, organisation.id);
	return `Saved. ${await described(caller, organisation, supplier.id)}`;
}

export const booksSupplierActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_suppliers',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list an organisation's supplier register: each supplier with its group, its bills and what is owed to it",
		guidance: 'Give the person the suppliers as the answer lists them.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) => describeSupplierRegister(organisation.name, await findSuppliersWithBills(caller.supabase, organisation.id))
	}),
	moduleAction('books', {
		name: 'read_supplier',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'read one supplier on the register with every bill kept against it: reference, due day, link to the bill, paid or not',
		guidance: 'Give the person the supplier and its bills as the answer says.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField, supplierId: supplierIdField }, ['organisationId', 'supplierId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const supplier = await findSupplier(caller.supabase, organisation.id, input.supplierId);
				return described(caller, organisation, supplier.id);
			})
	}),
	moduleAction('books', {
		name: 'add_supplier',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "put a supplier on an organisation's register, in its group (suppliers, subcontractors, labour, staff or overheads)",
		guidance: keepOnlyWhatTheyGave,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, name: nameField, group: supplierGroupField, email: supplierEmailField }, ['organisationId', 'name']),
		run: async (caller, input, organisation) => answerOrRefusal(booksRefusalOpenings.saving, () => runAdd(caller, input, organisation))
	}),
	moduleAction('books', {
		name: 'change_supplier',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "change a supplier's group or email on an organisation's register; its name stays, since its costs keep it by name",
		guidance: keepOnlyWhatTheyGave,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, supplierId: supplierIdField, group: supplierGroupField, email: supplierEmailField }, [
			'organisationId',
			'supplierId'
		]),
		run: async (caller, input, organisation) => answerOrRefusal(booksRefusalOpenings.changing, () => runChange(caller, input, organisation))
	}),
	...booksBillActions,
	...booksStatementActions,
	...booksCisRegistrationActions,
	...booksCisDeductionActions,
	...booksCisReturnActions,
	...booksServiceCostActions
];
