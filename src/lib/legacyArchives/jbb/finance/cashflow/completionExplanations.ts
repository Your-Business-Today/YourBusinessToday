/** The hover text the portal kept on the retention and completion rows, word for word. */
export const completionExplanations = {
	completionRelease:
		'The first retention release, forecast against the revised contract sum and due at practical completion. Once confirmed it moves into the claim, so it is no longer added back here.',
	practicalCompletion:
		'Left to claim, less cost centre drawdowns, uninvoiced work orders and unpaid purchase invoices, plus the first retention release — the net cash movement between now and practical completion',
	finalRelease:
		'The final retention release, forecast against the revised contract sum and due after the defects period. Once confirmed it moves into the claim, so it is no longer added back here.',
	projectCompletion:
		"Practical completion cashflow plus the final retention release — the project's net cash movement to the end of the defects period"
} as const;
