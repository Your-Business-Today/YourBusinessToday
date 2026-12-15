/** The groups a supplier is kept in (migration 0341 holds the same list). */
export const supplierGroups = ['suppliers', 'subcontractors', 'labour', 'staff', 'overheads'] as const;
export type SupplierGroup = (typeof supplierGroups)[number];

/** The group a contractor's CIS subcontractors are kept in. */
export const subcontractorsGroup: SupplierGroup = 'subcontractors';

export const supplierGroupLabels: Record<SupplierGroup, string> = {
	suppliers: 'Suppliers',
	subcontractors: 'Subcontractors',
	labour: 'Labour',
	staff: 'Staff',
	overheads: 'Overheads'
};

/** The longest each kept value may be (migration 0341 holds the same limits). */
export const supplierLimits = { longestName: 200, longestEmail: 320, longestReference: 200, longestFileUrl: 2000 } as const;

const secureAddressStart = 'https://';

export const supplierRefusals = {
	nameMissing: 'name is needed: the supplier as the bills name them.',
	nameTooLong: `name is at most ${supplierLimits.longestName} characters.`,
	groupNotKnown: `group is one of ${supplierGroups.join(', ')}.`,
	emailTooLong: `email is at most ${supplierLimits.longestEmail} characters.`,
	referenceTooLong: `reference is at most ${supplierLimits.longestReference} characters.`,
	fileUrlNotSecure: `fileUrl is a link to the bill starting ${secureAddressStart}, at most ${supplierLimits.longestFileUrl} characters.`
} as const;

export function isSupplierGroup(group: string): group is SupplierGroup {
	return (supplierGroups as readonly string[]).includes(group);
}

export function supplierNameRefusal(name: string): string | null {
	if (name.length === 0) return supplierRefusals.nameMissing;
	return name.length > supplierLimits.longestName ? supplierRefusals.nameTooLong : null;
}

export function fileUrlRefusal(fileUrl: string): string | null {
	if (fileUrl === '') return null;
	const isSecure = fileUrl.startsWith(secureAddressStart);
	const fits = fileUrl.length <= supplierLimits.longestFileUrl;
	return isSecure && fits ? null : supplierRefusals.fileUrlNotSecure;
}
