const uniqueViolation = '23505';

/** Whether the database refused a row because one with the same key is already there. */
export function isUniqueViolation(error: { code?: string } | null): boolean {
	return error?.code === uniqueViolation;
}
