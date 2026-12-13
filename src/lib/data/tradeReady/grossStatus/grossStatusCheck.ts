import { roundToPence } from '$lib/data/books/money';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import { businessForms, grossReplies, type BusinessForm, type GrossReply, type GrossStatusAnswers } from './grossStatusAnswers';

export type TestResult = 'pass' | 'fail' | 'check';

export type GrossTest = 'registered' | 'business' | 'turnover' | 'compliance';

export type GrossStatusCheck = {
	verdict: TestResult;
	results: Record<GrossTest, TestResult>;
	turnoverNeeded: number;
	shortBy: number | null;
	keptEachYear: number | null;
};

export const testResults = { pass: 'pass', fail: 'fail', check: 'check' } as const satisfies Record<TestResult, TestResult>;

export const grossTests: GrossTest[] = ['registered', 'business', 'turnover', 'compliance'];

export function turnoverNeededFor(form: BusinessForm, people: number, rules: TaxYearRules): number {
	const { turnoverPerPerson, turnoverForWholeBusiness } = rules.grossPaymentStatus;
	if (form === businessForms.soleTrader) return turnoverPerPerson;
	return Math.min(turnoverPerPerson * Math.max(1, people), turnoverForWholeBusiness);
}

/** HMRC's three tests, and being registered first, read from the person's answers. Null until anything is answered. */
export function grossStatusCheckFor(answers: GrossStatusAnswers, rules: TaxYearRules): GrossStatusCheck | null {
	const { turnover, replies } = answers;
	const hasAnswered = turnover !== null || Object.keys(replies).length > 0;
	if (!hasAnswered) return null;
	const turnoverNeeded = turnoverNeededFor(answers.form, answers.people, rules);
	const results: Record<GrossTest, TestResult> = {
		registered: resultOf(replies.registered),
		business: resultOf(replies.bankAccount),
		turnover: turnoverResult(turnover, turnoverNeeded),
		compliance: bothOf(resultOf(replies.returnsOnTime), resultOf(replies.paidOnTime))
	};
	const verdict = bothOf(...Object.values(results));
	const isShort = turnover !== null && turnover < turnoverNeeded;
	const isWorthKeeping = turnover !== null && turnover > 0 && verdict !== testResults.fail;
	const { registeredRate } = rules.constructionIndustryScheme;
	return {
		verdict,
		results,
		turnoverNeeded,
		shortBy: isShort ? turnoverNeeded - turnover : null,
		keptEachYear: isWorthKeeping ? roundToPence(turnover * registeredRate) : null
	};
}

function resultOf(reply: GrossReply | undefined): TestResult {
	if (reply === grossReplies.yes) return testResults.pass;
	if (reply === grossReplies.no) return testResults.fail;
	return testResults.check;
}

function turnoverResult(turnover: number | null, needed: number): TestResult {
	if (turnover === null) return testResults.check;
	return turnover >= needed ? testResults.pass : testResults.fail;
}

function bothOf(...results: TestResult[]): TestResult {
	if (results.includes(testResults.fail)) return testResults.fail;
	if (results.every((result) => result === testResults.pass)) return testResults.pass;
	return testResults.check;
}
