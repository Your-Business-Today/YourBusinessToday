/** One note beside the statement: the figure it explains, then how the portal worked it out. */
export type CashflowSourceNote = { subject: string; text: string };

/** The notes the portal's Cashflow tab kept beside the statement, word for word. */
export const cashflowSourceNotes: CashflowSourceNote[] = [
	{
		subject: 'Project claim',
		text: "is the valuation report's counting lines — contract works, provisional sums, contingency and variations."
	},
	{
		subject: 'Cash allocated',
		text: 'counts valuation invoices the client has paid plus retention withheld on works complete (held less confirmed releases, from the retention terms on the Setup tab). Valuation invoices are raised net of retention, so retention held is money earned but not invoiceable until released.'
	},
	{
		subject: 'Left to claim',
		text: 'is the project claim less cash allocated, and also less the retention that will be withheld on the works still to value — that slice of the remainder is never invoiceable on a valuation, and comes back through the two release rows instead. Deducting it here is what stops the statement counting it twice.'
	},
	{
		subject: 'Cost centre drawdowns',
		text: "reuse the Financials tab's drawdown figure to the penny, so the two always agree: each cost centre's unspent target cost, with finalised lines realised to profit / loss and reconciliation packages accounted for. Overspent centres are not netted off — netting read as recouping every overspend — so the statement spends the full drawdown and shows the overspends on their own rows below."
	},
	{
		subject: 'Cost centre overspends',
		text: 'are the other side of the same split: committed cost already past target. They sit in their own card under the statement as the buy back still available — the position improves by an overspend only where it is actually bought back, so the completion cashflow never assumes it.'
	},
	{
		subject: 'Uninvoiced work orders',
		text: "are committed order value suppliers haven't billed yet, from the invoice links managed on the WO Allocation tab."
	},
	{
		subject: 'Unpaid Xero purchase invoices',
		text: 'is the net still owed on allocated purchase lines, part-payment aware: each bill\'s outstanding amount is read from Xero on every sync, so a part-paid bill counts only its remainder and the figure tracks the aged payables. Bills tracked to this site in Xero but not yet allocated in JBB Portal are warned about on the row rather than silently missed.'
	},
	{
		subject: 'The retention releases',
		text: 'are forecast against the revised contract sum with due dates anchored to practical completion. A confirmed release is no longer added back because it has moved into the claim — and, once paid, into cash allocated.'
	},
	{
		subject: 'Potential — unapproved variations',
		text: "sits in its own dashed card below the statement because nothing in it is confirmed: variations still quoting, issued, or awaiting an Architect's Instruction, at their estimated values. Approved variations are already inside the project claim; rejected ones are gone. The costs to deliver them are not yet in the drawdowns, so the potential figure is the upper bound of the upside."
	}
];
