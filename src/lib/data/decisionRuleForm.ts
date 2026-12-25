/** The names of the fields a director records the company's own decision rule with on the meeting page. */
export const decisionRuleFields = {
	quorum: 'quorum',
	agreement: 'agreement',
	chairHasCastingVote: 'chairHasCastingVote',
	articlesReference: 'articlesReference'
} as const;

const tickedValue = 'on';

/** The decision rule form, as the input record_board_decision_rule takes: the quorum as a number, the tick as true or false. */
export function decisionRuleInputOf(formData: FormData): Record<string, unknown> {
	return {
		quorum: Number(formData.get(decisionRuleFields.quorum)),
		agreement: String(formData.get(decisionRuleFields.agreement) ?? ''),
		chairHasCastingVote: formData.get(decisionRuleFields.chairHasCastingVote) === tickedValue,
		articlesReference: String(formData.get(decisionRuleFields.articlesReference) ?? '')
	};
}
