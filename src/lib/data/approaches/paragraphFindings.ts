import { fewestFindingsUsed, isParagraphFinding, noFindingUsed, researchTopicOrder, type ParagraphFinding } from '../prospectResearch/researchTopics';

const blankLine = /\n\s*\n/;

/** The email's paragraphs as the reader sees them: the words between blank lines, empty ones left out. */
export function paragraphsOf(body: string): string[] {
	return body.split(blankLine).map((paragraph) => paragraph.trim()).filter((paragraph) => paragraph !== '');
}

const howToName = `one of ${[...researchTopicOrder, noFindingUsed].join(', ')}`;

/**
 * Which finding each paragraph of the body used, in order; or the refusal naming what is wrong. An email has to
 * visibly use the research, so at least two different findings must be named.
 */
export function readParagraphFindings(body: string, named: string[]): ParagraphFinding[] | string {
	const paragraphCount = paragraphsOf(body).length;
	if (named.length !== paragraphCount)
		return `paragraphFindings names ${named.length} paragraph(s) but the body has ${paragraphCount}: give one for each paragraph, in order. Nothing was drafted.`;
	const unknown = named.find((value) => !isParagraphFinding(value));
	if (unknown !== undefined) return `paragraphFindings: "${unknown}" is not a finding; each is ${howToName}. Nothing was drafted.`;
	const findings = named as ParagraphFinding[];
	const usedCount = new Set(findings.filter((finding) => finding !== noFindingUsed)).size;
	if (usedCount < fewestFindingsUsed)
		return `The email uses ${usedCount} of the firm's findings; it must use at least ${fewestFindingsUsed}, so the reader sees we looked. Nothing was drafted.`;
	return findings;
}

/** One paragraph of an email beside the finding it was written from. */
export type SourcedParagraph = { paragraph: string; finding: ParagraphFinding };

/** Each paragraph beside the finding it used; a draft from before the research was kept shows none. */
export function paragraphsWithFindings(body: string, findings: ParagraphFinding[] | null): SourcedParagraph[] {
	return paragraphsOf(body).map((paragraph, index) => ({ paragraph, finding: findings?.[index] ?? noFindingUsed }));
}
