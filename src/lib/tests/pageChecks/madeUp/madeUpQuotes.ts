import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';
import { madeUpAccounts, madeUpChart, madeUpCostCentreId } from './madeUpBooks';
import { companyRow, madeUpClients, madeUpLeads } from './madeUpCompanies';
import { madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';

const [alderAndFinch] = madeUpLeads;
const [elmRow] = madeUpClients;

export const quotedCompanyId = elmRow.id;
export const unquotedCompanyId = alderAndFinch.id;
export const madeUpQuotesAddress = `/organisations/${madeUpOrganisationId}/sales/quotes`;

const pricedLine = (position: number, name: string, figures: Partial<MadeUpRow>): MadeUpRow => ({
	position,
	name,
	delivers: '',
	timing: '',
	fee_basis: 'fixed',
	fee_note: '',
	discount_percent: 0,
	income_account_id: madeUpAccounts.sales,
	cost_centre_id: madeUpCostCentreId,
	vat_rate: 'standard',
	vat_percent: 20,
	...figures
});

/** Elm Row's quote, its second version: a set-up stage, a monthly service at a discount, and a stage not priced yet. */
const elmRowQuote: MadeUpRow = {
	id: '73737373-7373-4373-8373-000000000002',
	client_id: elmRow.id,
	version: 2,
	title: 'Portal set-up and support',
	introduction: 'The portal set up for the office, then kept running each month.',
	terms: 'Prices exclude VAT, which is added at the rate shown.',
	prepared_on: '2026-12-01',
	valid_until: '2026-12-31',
	filed_at: '2026-12-01T10:00:00Z',
	lead_quote_lines: [
		pricedLine(1, 'Set-up', { delivers: 'The portal, with your records moved in', timing: 'Two weeks', quantity: 1, unit_price: 2500, fee_amount: 2500 }),
		pricedLine(2, 'Support', { fee_basis: 'monthly', quantity: 2, unit_price: 300, discount_percent: 10, fee_amount: 540 }),
		pricedLine(3, 'Training day', { quantity: null, unit_price: null, fee_amount: null, fee_note: 'Priced before it starts', vat_rate: 'none', vat_percent: 0 })
	]
};

const firstVersion = { ...elmRowQuote, id: '73737373-7373-4373-8373-000000000001', version: 1, title: 'Portal set-up', filed_at: '2026-11-20T10:00:00Z' };

/** The organisation's register, Sales and Books on, with Elm Row quoted twice and Alder & Finch not yet. */
export function quotesKept(): MadeUpData {
	return madeUpTogether(madeUpStaffMember, {
		tables: {
			...madeUpChart,
			organisation_modules: [
				{ organisation_id: madeUpOrganisationId, module: 'sales', is_on: true },
				{ organisation_id: madeUpOrganisationId, module: 'books', is_on: true }
			],
			clients: [companyRow(alderAndFinch), companyRow(elmRow)],
			lead_quotes: [elmRowQuote, firstVersion]
		}
	});
}
