import type { Supplier } from './supplierRegister';
import { isSupplierGroup, supplierLimits, supplierNameRefusal, supplierRefusals } from './supplierRules';

type SupplierFields = Record<string, unknown>;

const textOf = (fields: SupplierFields, name: string) => String(fields[name] ?? '').trim();

const defaultGroup = 'suppliers';

/** A new supplier as given, each value checked against its column, or the first refusal naming the field and its limit. */
export function readNewSupplier(fields: SupplierFields): Omit<Supplier, 'id'> | string {
	const name = textOf(fields, 'name');
	const nameRefusal = supplierNameRefusal(name);
	if (nameRefusal !== null) return nameRefusal;
	const changes = changedSettingsOf(fields, { group: defaultGroup, email: '' });
	if (typeof changes === 'string') return changes;
	return { name, ...changes };
}

/** A supplier's group and email as given, keeping what is there for any left out, or the refusal naming the field. */
export function changedSettingsOf(fields: SupplierFields, kept: Pick<Supplier, 'group' | 'email'>): Pick<Supplier, 'group' | 'email'> | string {
	const groupGiven = textOf(fields, 'group');
	const emailGiven = fields.email === undefined ? kept.email : textOf(fields, 'email');
	const group = groupGiven === '' ? kept.group : groupGiven;
	if (!isSupplierGroup(group)) return supplierRefusals.groupNotKnown;
	if (emailGiven.length > supplierLimits.longestEmail) return supplierRefusals.emailTooLong;
	return { group, email: emailGiven };
}
