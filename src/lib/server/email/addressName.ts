const charactersAnAddressCannotHoldInAName = /["\\<>\r\n]/g;

/** A name as it may stand in front of an address: what would break the address is left out. */
export function nameInAnAddress(name: string): string {
	const nameWithoutThem = name.replace(charactersAnAddressCannotHoldInAName, '');
	return nameWithoutThem.trim();
}

/** An address with the name a reader sees in front of it, such as "Harbour Lane Ltd" in front of its own address. */
export function addressInTheNameOf(name: string, address: string): string {
	const shownName = nameInAnAddress(name);
	if (shownName === '') return address;
	return `"${shownName}" <${address}>`;
}
