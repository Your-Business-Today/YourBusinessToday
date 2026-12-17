import { lookup } from 'node:dns/promises';

/** The public address the person's browser reached YBT at, read from the name it asked for, or null when it cannot be told. */
export async function vendorPublicIpOf(hostName: string): Promise<string | null> {
	try {
		const { address } = await lookup(hostName);
		return address;
	} catch {
		return null;
	}
}
