const charactersAnAddressCannotHoldInAName = /["\\<>\r\n]/g;

/** A name as it may stand in front of an address: what would break the address is left out. */
export function nameInAnAddress(name: string): string {
	return name.replace(charactersAnAddressCannotHoldInAName, '').trim();
}

/** An address with the name a reader sees in front of it, "Harbour Lane Ltd" <harbour-lane@mail.yourbusiness.today>. */
export function addressInTheNameOf(name: string, address: string): string {
	const shownName = nameInAnAddress(name);
	if (shownName === '') return address;
	return `"${shownName}" <${address}>`;
}
