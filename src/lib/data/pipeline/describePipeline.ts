import { describeCounts, pipelineSummary, type PipelineCounts } from './pipelineCounts';
import { pipelineStageLabels } from './pipelineStages';
import { describeDiscussion } from '../approachDiscussion/discussionMessage';
import { describeContext, describePeople } from './describeFirmPeople';
import { formatBritishDate } from '../britishDate';
import { describeLinkedFirms, describeRegarding, regardedNames } from '../prospectLinks/linkedFirm';
import { describeFinancials } from '../prospectSummary/keyFinancials';
import { describeSummary } from '../prospectSummary/prospectSummary';
import { describeFindings } from '../prospectResearch/describeResearch';
import { findingNumberOf } from './findingNumbers';
import { describeFollowUps } from '../followUps/followUp';
import { describeTestLabel, isLabelled } from '../approaches/approachTestLabel';
import { paragraphsWithFindings } from '../approaches/paragraphFindings';
import { approachFooterOf, stopLinkPlaceholder } from '../approaches/approachFooter';
import type { FirmCard } from './firmCard';
import { describeRanking } from '../approachRanking/readyRanking';
import type { PipelineRow, PipelineView } from './pipelineView';
import type { ProspectFinding } from '../prospectResearch/prospectFinding';

/** The Pipeline at one stage as a Claude reads it: the summary, the counts, then each firm on a line. */
export function describePipelineView({ stage, counts, rows, countAtStage }: PipelineView): string {
	const isCut = rows.length < countAtStage;
	const cut = isCut ? `, the first ${rows.length} listed` : '';
	const heading = `${pipelineStageLabels[stage]}: ${countAtStage} firm(s)${cut}.`;
	const lines = rows.map(rowLine);
	return [pipelineSummary(counts), `By stage: ${countsLine(counts)}`, '', heading, ...lines].join('\n');
}

function rowLine({ name, companyNumber, line, ranking }: PipelineRow): string {
	const rankedOn = ranking === null ? '' : ` — ${describeRanking(ranking)}`;
	return `- ${name} (${companyNumber}): ${line}${rankedOn}`;
}

function countsLine(counts: PipelineCounts): string {
	return describeCounts(counts, pipelineStageLabels);
}

/** One firm's card as a Claude reads it: its stage, its key financials and summary, the five findings with their pages, and the email with the finding behind each paragraph. */
export function describeFirmCardText(card: Omit<FirmCard, 'route'>): string {
	const kept = card.research.flatMap(({ kept: finding }) => (finding === null ? [] : [finding])) as ProspectFinding[];
	const stage = `${card.name} (${card.companyNumber}) is at ${pipelineStageLabels[card.stage]}: ${card.line}`;
	const staleness = card.hasContextSinceEmail ? ['Something was added after this email was written, so it may not use it.', ''] : [];
	const about = [describeFinancials(card.financials), describeSummary(card.summary), describeFindings(card.name, kept), describePeople(card.people), describeLinkedFirms(card.linked), describeContext(card.context)].join('\n\n');
	return [stage, '', about, '', ...staleness, describeEmail(card), ...describeHistory(card)].join('\n');
}

function describeHistory({ history, leadHref, meetingHref }: Omit<FirmCard, 'route'>): string[] {
	if (history.length === 0) return [];
	const steps = history.map((step) => `- ${formatBritishDate(step.at)}: ${step.said}`);
	const links = [leadHref === null ? null : `The lead: ${leadHref}`, meetingHref === null ? null : `The meeting: ${meetingHref}`];
	return ['', 'Since the email:', ...steps, ...links.filter((link): link is string => link !== null)];
}

function describeEmail(card: Omit<FirmCard, 'route'>): string {
	const { approach, picture } = card;
	if (approach === null) return 'The email: not written yet.';
	const lines = paragraphsWithFindings(approach.body, approach.paragraphFindings).map(({ paragraph, finding }) => {
		const number = findingNumberOf(finding);
		return number === null ? paragraph : `${paragraph} [${number}: ${finding}]`;
	});
	const regarding = describeRegarding(regardedNames(card, card.linked, approach));
	const tested = isLabelled(card.testLabel) ? `, ${describeTestLabel(card.testLabel)}` : '';
	const heading = `The email (${approach.state}, approach ${approach.id}${tested}), to ${approach.toEmail}${regarding}:`;
	const pictured = picture === null ? [] : [`Above the sign-off, the picture ${picture.file}: "${picture.words}", opening ${picture.link}`];
	const footer = approachFooterOf(card.name, stopLinkPlaceholder);
	return [heading, `Subject: ${approach.subject}`, '', ...lines, ...pictured, '', '--', footer, ...describeFollowUps(card.followUps), '', describeDiscussion(card.discussion)].join('\n');
}
