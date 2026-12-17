import { areaScores } from './tapCardChoices';
import { scoredAreas } from './preOnboardingQuestions';
import type { PreOnboardingAnswers } from './validatePreOnboardingAnswers';

type ScoredArea = { area: string; score: number };

const notScored = -1;

function scoreOf(answers: PreOnboardingAnswers, key: string): number {
	const picked = answers[key];
	if (typeof picked !== 'string') return notScored;
	return areaScores.findIndex((score) => score === picked);
}

/** The areas the lead scored highest, the ones keeping them up at night; more than one when they tie, none unscored. */
export function areasToFixFirst(answers: PreOnboardingAnswers): string[] {
	const scored: ScoredArea[] = scoredAreas.map(({ key, area }) => ({ area, score: scoreOf(answers, key) }));
	const highest = Math.max(...scored.map((area) => area.score));
	if (highest === notScored) return [];
	return scored.filter((area) => area.score === highest).map((area) => area.area);
}
