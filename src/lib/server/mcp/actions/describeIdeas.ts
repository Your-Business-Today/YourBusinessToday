import { formatBritishDate } from '$lib/data/britishDate';
import { wasProject, type Idea } from '$lib/data/ideas/idea';
import { ideaCategoryLabels } from '$lib/data/ideas/ideaRules';

export const noIdeasWaiting = 'No ideas are waiting. add_idea keeps one, and move_project_to_ideas moves a project on hold here.';

function projectWords(idea: Idea): string {
	if (!wasProject(idea)) return '';
	return `, was a project (projectId: ${idea.projectId}) and holds its goals and tasks`;
}

function ideaLine(idea: Idea, rank: number): string {
	return `${rank}. ${idea.summary} — ${ideaCategoryLabels[idea.category]}, had by ${idea.hadByName}, added ${formatBritishDate(idea.createdAt)}${projectWords(idea)} (ideaId: ${idea.id})`;
}

/** The ideas waiting, one line each, ranked in priority order with the next best first. */
export function describeIdeas(ideas: Idea[]): string {
	if (ideas.length === 0) return noIdeasWaiting;
	const lines = ideas.map((idea, place) => ideaLine(idea, place + 1));
	return ['Ideas, the stage before a project, in priority order, the next best first (move_idea reorders them):', ...lines].join('\n');
}

/** One idea in full, with its rank among every idea waiting. */
export function describeIdea(idea: Idea, rank: number): string {
	const detailLines = idea.details === '' ? ['No detailed information yet.'] : ['Detailed information:', idea.details];
	return [ideaLine(idea, rank), '', ...detailLines].join('\n');
}
