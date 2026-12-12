/** Where the staff register is kept (migration 0353). */
export const staffTables = {
	members: 'staff_members',
	versions: 'staff_member_versions',
	documents: 'staff_documents'
} as const;

/** The private bucket a person's documents are kept in, reached only through short signed links. */
export const staffDocumentsBucket = 'staff-documents';
