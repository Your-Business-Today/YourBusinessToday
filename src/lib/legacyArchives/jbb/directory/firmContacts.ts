/** Someone at a firm beyond its primary contact, as the Other contacts panel listed them. */
export type FirmContact = { contactId: string; name: string; email: string; phone: string };

/** The firm's other contacts, A–Z by name. */
export function firmContactsOf(rows: Record<string, string>[], firmId: string): FirmContact[] {
	return rows
		.filter((fields) => fields.SubcontractorId === firmId)
		.map((fields) => ({
			contactId: fields.CompanyContactId ?? '',
			name: fields.Name ?? '',
			email: fields.Email ?? '',
			phone: fields.Phone ?? ''
		}))
		.sort((one, other) => one.name.localeCompare(other.name));
}

/** The line above the other contacts naming the primary one, as the portal wrote it. */
export function primaryContactLineOf(contactName: string, contactEmail: string): string {
	const primary = [contactName, contactEmail].filter((part) => part.trim() !== '').join(', ');
	if (primary === '') return 'This record had no primary contact.';
	return `The primary contact is ${primary}.`;
}
