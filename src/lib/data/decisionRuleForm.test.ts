import { describe, expect, it } from 'vitest';
import { decisionRuleInputOf } from './decisionRuleForm';
import { validateDecisionRule } from './validateDecisionRule';
import { boardDecisionRefusals } from './boardroomDecisionRules';
import { formDataOf } from '$lib/tests/formDataOf';

const ownRule = { quorum: '3', agreement: 'unanimous', articlesReference: 'Article 12' };

describe("the form for the company's own decision rule", () => {
	it('reads as the input record_board_decision_rule takes, the casting vote off unless ticked', () => {
		const withoutCastingVote = { source: 'own_articles', quorum: 3, agreement: 'unanimous', hasChairCastingVote: false, articlesReference: 'Article 12' };
		expect(validateDecisionRule(decisionRuleInputOf(formDataOf(ownRule)))).toEqual(withoutCastingVote);
		const ticked = formDataOf({ ...ownRule, chairHasCastingVote: 'on' });
		expect(validateDecisionRule(decisionRuleInputOf(ticked))).toEqual({ ...withoutCastingVote, hasChairCastingVote: true });
	});

	it('is refused by the same check as the connector without a quorum or a reference to the articles', () => {
		expect(validateDecisionRule(decisionRuleInputOf(formDataOf({ ...ownRule, quorum: '' })))).toBe(boardDecisionRefusals.quorumNotANumber);
		expect(validateDecisionRule(decisionRuleInputOf(formDataOf({ ...ownRule, articlesReference: ' ' })))).toBe(boardDecisionRefusals.articlesReferenceMissing);
	});
});
