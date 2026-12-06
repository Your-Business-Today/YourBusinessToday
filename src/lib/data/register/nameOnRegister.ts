/** A firm as people know it: its name on the register, or its company number when the register has no name for it. */
export function nameOnRegisterOr(company: { name: string } | undefined, companyNumber: string): string {
	const name = company?.name.trim() ?? '';
	if (name === '') return companyNumber;
	return name;
}
