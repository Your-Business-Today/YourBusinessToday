import { badgeText } from '$lib/data/lifecycleBadge';
import { buildStageMeanings } from '$lib/data/buildStage';
import { cardCountPhrase, workKindLabels, type ScrumBoard, type ScrumCard, type ScrumColumn } from '$lib/data/scrumBoard';
import { velocityWeekCount, weekLabelOf, type Velocity } from '$lib/data/weeklyVelocity';

const boardHeading =
	'Development by build stage — where each bug, feature and infrastructure task stands, bugs first in each column; ' +
	'a card that waits for an unfinished task, counts toward a long term goal, or was considered and left as not buildable says so, and is not built yet:';

const longTermFact = 'under a long term goal';

/** The Development side as its scrum board shows it: each column with its count and points, then the weekly velocity. */
export function describeScrumBoard(board: ScrumBoard): string {
	return [boardHeading, ...board.columns.flatMap(columnLines), '', ...velocityLines(board.velocity)].join('\n');
}

function columnLines(column: ScrumColumn): string[] {
	const heading = `${column.label} (${buildStageMeanings[column.stage]}) — ${cardCountPhrase(column.cardCount)}, ${column.totalPoints} points`;
	if (column.cardCount === 0) return [`${heading}.`];
	return [`${heading}:`, ...column.cards.map(cardLine)];
}

function cardLine(card: ScrumCard): string {
	const facts = [workKindLabels[card.workKind].toLowerCase(), `${card.storyPoints} points`, ...optionalFacts(card)];
	return `- ${card.title} — ${facts.join(', ')} (id: ${card.id})`;
}

function optionalFacts(card: ScrumCard): string[] {
	const waitFact = card.waitsForTitle === null ? [] : [`waits for "${card.waitsForTitle}"`];
	const horizonFact = card.isLongTerm ? [longTermFact] : [];
	const leftFact = card.leftAs === null ? [] : [`left as ${card.leftAs}`];
	const modelFact = card.modelLabel === null ? [] : [`needs ${card.modelLabel}`];
	const lifecycleFact = card.lifecycle === null ? [] : [badgeText(card.lifecycle)];
	const pullRequestFact = card.pullRequestUrl === '' ? [] : [`pull request ${card.pullRequestUrl}`];
	return [...waitFact, ...horizonFact, ...leftFact, ...modelFact, ...lifecycleFact, ...pullRequestFact];
}

function velocityLines(velocity: Velocity): string[] {
	const weeks = velocity.weeks.map((week) => `week of ${weekLabelOf(week.weekStart)}: ${week.points}`);
	return [
		`Velocity — story points that went live in each of the last ${velocityWeekCount} weeks, Monday to Sunday UK time, by the deploys read_deploy_history lists, this week last:`,
		`${weeks.join('; ')}.`,
		`Average: ${velocity.averagePoints} points a week.`
	];
}
