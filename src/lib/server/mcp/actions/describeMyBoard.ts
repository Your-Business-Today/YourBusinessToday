import { boardLineKinds, boardStandingLabels, type BoardLine } from '$lib/data/boardStanding';
import { countOf } from '$lib/data/countOf';

const emptyBoard = 'Your board is empty: you own no project, are on none, and have no idea waiting.';

/** A person's board as read_my_board gives it: one line for each project and idea, what most needs a look first. */
export function describeMyBoard(lines: BoardLine[]): string {
	if (lines.length === 0) return emptyBoard;
	const projectCount = lines.filter((line) => line.kind === boardLineKinds.project).length;
	const ideaCount = lines.length - projectCount;
	const heading = `# Your board: ${countOf(projectCount, 'project')}, ${countOf(ideaCount, 'idea')} not yet a project`;
	return [heading, ...lines.map(boardLineText)].join('\n');
}

function boardLineText(line: BoardLine): string {
	const company = line.companyName === '' ? '' : ` (${line.companyName})`;
	const parts = [
		boardStandingLabels[line.standing],
		line.waitsOn === '' ? '' : `waits on ${line.waitsOn}`,
		line.nextStep === '' ? '' : `next: "${line.nextStep}"`,
		line.warning === '' ? '' : `⚠ ${line.warning}`
	];
	const said = parts.filter((part) => part !== '').join('; ');
	return `- ${line.name}${company}: ${said} (${line.kind} id: ${line.id})`;
}
