import { companyDetails } from '$lib/data/companyDetails';

const accountsMailbox = 'accounts@yourbusiness.today';

/** Who Your Business Today's own invoices go out as: the company's accounts mailbox, never the address that sends invitations. */
export const accountsSender = `${companyDetails.legalName} <${accountsMailbox}>`;

/** Who an invoice goes out as, written as a Claude reads it before an action sends one: the accounts mailbox in the seller's name. */
export const accountsSenderInTheSellersName = `"<the seller> via ${companyDetails.tradingName}" <${accountsMailbox}>`;

const yourBusinessTodaysNames = [companyDetails.legalName, companyDetails.tradingName];

const charactersAnAddressCannotHoldInAName = /["\\<>\r\n]/g;

/**
 * Who an invoice from this seller goes out as. Your Business Today's own go as itself; any other seller's go from the
 * same accounts mailbox in the seller's name, "Jewel Passive Fire Protection Ltd via Your Business Today", so the
 * customer sees who is billing them.
 */
export function accountsSenderFor(seller: { name: string }): string {
	const nameInTheAddress = seller.name.replace(charactersAnAddressCannotHoldInAName, '').trim();
	const isOurOwn = nameInTheAddress === '' || yourBusinessTodaysNames.includes(nameInTheAddress);
	if (isOurOwn) return accountsSender;
	return `"${nameInTheAddress} via ${companyDetails.tradingName}" <${accountsMailbox}>`;
}
