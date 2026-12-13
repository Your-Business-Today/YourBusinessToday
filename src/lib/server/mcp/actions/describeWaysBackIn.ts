import { formatUkDateTime } from '$lib/data/britishDate';
import { isWaitingForConfirmation, type WayBackIn } from '$lib/data/secondStep/wayBackIn';

/** The ways back in, as the admin page shows them: those waiting on an administrator, then the trail of those confirmed. */
export function describeWaysBackIn(waysBackIn: WayBackIn[]): string {
	const waiting = waysBackIn.filter(isWaitingForConfirmation).map(describeWaiting);
	const confirmed = waysBackIn.filter((wayBackIn) => !isWaitingForConfirmation(wayBackIn)).map(describeConfirmed);
	return [
		'Ways back in waiting (people who lost their second step; confirm it is them before confirm_second_step_recovery):',
		...(waiting.length === 0 ? ['- nobody is waiting'] : waiting),
		'Ways back in confirmed:',
		...(confirmed.length === 0 ? ['- none yet'] : confirmed)
	].join('\n');
}

function describeWaiting(wayBackIn: WayBackIn): string {
	return `- ${wayBackIn.accountEmail}, asked ${formatUkDateTime(wayBackIn.askedAt)} — recovery ${wayBackIn.id}`;
}

function describeConfirmed(wayBackIn: WayBackIn): string {
	const removedAt = formatUkDateTime(wayBackIn.confirmedAt ?? '');
	return `- ${wayBackIn.accountEmail}, asked ${formatUkDateTime(wayBackIn.askedAt)}; second step removed ${removedAt} by ${wayBackIn.confirmedByEmail}`;
}
