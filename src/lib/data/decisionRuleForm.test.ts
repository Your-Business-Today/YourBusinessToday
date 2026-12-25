import { describe, expect, it } from 'vitest';
import { decisionRuleInputOf } from './decisionRuleForm';
import { validateDecisionRule } from './validateDecisionRule';
import { boardDecisionRefusals } from './boardroomDecisionRules';

function formOf(fields: Record<string, string>): FormData {
	const formData = new FormData();
	Object.entries(fields).forEach(([name, value]) => formData.append(name, value));
	return formData;
}

const ownRule = { quorum: '3', agreement: 'unanimous', articlesReference: 'Article 12' };

describe("the form for the company's own decision rule", () => {
	it('reads as the input record_board_decision_rule takes, the casting vote off unless ticked', () => {
		const withoutCastingVote = { source: 'own_articles', quorum: 3, agreement: 'unanimous', hasChairCastingVote: false, articlesReference: 'Article 12' };
		expect(validateDecisionRule(decisionRuleInputOf(formOf(ownRule)))).toEqual(withoutCastingVote);
		const ticked = formOf({ ...ownRule, chairHasCastingVote: 'on' });
		expect(validateDecisionRule(decisionRuleInputOf(ticked))).toEqual({ ...withoutCastingVote, hasChairCastingVote: true });
	});

	it('is refused by the same check as the connector without a quorum or a reference to the articles', () => {
		expect(validateDecisionRule(decisionRuleInputOf(formOf({ ...ownRule, quorum: '' })))).toBe(boardDecisionRefusals.quorumNotANumber);
		expect(validateDecisionRule(decisionRuleInputOf(formOf({ ...ownRule, articlesReference: ' ' })))).toBe(boardDecisionRefusals.articlesReferenceMissing);
	});
});
