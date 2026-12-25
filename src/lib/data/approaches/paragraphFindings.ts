import { fewestFindingsUsed, isParagraphFinding, noFindingUsed, researchTopicOrder, type ParagraphFinding } from '../prospectResearch/researchTopics';
import type { ApproachTestLabel } from './approachTestLabel';

const blankLine = /\n\s*\n/;

/** The email's paragraphs as the reader sees them: the words between blank lines, empty ones left out. */
export function paragraphsOf(body: string): string[] {
	return body.split(blankLine).map((paragraph) => paragraph.trim()).filter((paragraph) => paragraph !== '');
}

const howToName = `one of ${[...researchTopicOrder, noFindingUsed].join(', ')}`;

/** How many different findings must shape an email with this label: a version with no round marks no test round. */
export function fewestFindingsIn(label: ApproachTestLabel): number {
	return label.round === null ? fewestFindingsUsed.inAnyEmail : fewestFindingsUsed.inATestRound;
}

function testRoundHint(fewestFindings: number): string {
	const isTestRound = fewestFindings === fewestFindingsUsed.inATestRound;
	return isTestRound ? '' : ` An email given its testRound needs only ${fewestFindingsUsed.inATestRound}.`;
}

/**
 * Which finding shaped each paragraph of the body, in order; or the refusal naming what is wrong. The research decides
 * what an email says and is never recited in it (James, 8 Dec 2026), so a paragraph names the finding behind it whether
 * or not a fact from it is said, and at least the fewest different findings must be named.
 */
export function readParagraphFindings(body: string, named: string[], fewestFindings: number = fewestFindingsUsed.inAnyEmail): ParagraphFinding[] | string {
	const paragraphCount = paragraphsOf(body).length;
	if (named.length !== paragraphCount)
		return `paragraphFindings names ${named.length} paragraph(s) but the body has ${paragraphCount}: give one for each paragraph, in order. Nothing was drafted.`;
	const unknown = named.find((value) => !isParagraphFinding(value));
	if (unknown !== undefined) return `paragraphFindings: "${unknown}" is not a finding; each is ${howToName}. Nothing was drafted.`;
	const findings = named as ParagraphFinding[];
	const usedCount = new Set(findings.filter((finding) => finding !== noFindingUsed)).size;
	if (usedCount < fewestFindings)
		return `${usedCount} of the firm's findings shaped the email; at least ${fewestFindings} must, so it fits this firm alone.${testRoundHint(fewestFindings)} Nothing was drafted.`;
	return findings;
}

/** One paragraph of an email beside the finding it was written from. */
export type SourcedParagraph = { paragraph: string; finding: ParagraphFinding };

/** Each paragraph beside the finding it used; a draft from before the research was kept shows none. */
export function paragraphsWithFindings(body: string, findings: ParagraphFinding[] | null): SourcedParagraph[] {
	return paragraphsOf(body).map((paragraph, index) => ({ paragraph, finding: findings?.[index] ?? noFindingUsed }));
}
