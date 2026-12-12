import { formatBritishDate } from '$lib/data/britishDate';
import { wasProject, type Idea } from '$lib/data/ideas/idea';
import { ideaCategoryLabels } from '$lib/data/ideas/ideaRules';

export const noIdeasWaiting = 'No ideas are waiting. add_idea keeps one, and move_project_to_ideas moves a project on hold here.';

function projectWords(idea: Idea): string {
	if (!wasProject(idea)) return '';
	return `, was a project (projectId: ${idea.projectId}) and holds its goals and tasks`;
}

function ideaLine(idea: Idea): string {
	return `- ${idea.summary} — ${ideaCategoryLabels[idea.category]}, had by ${idea.hadByName}, added ${formatBritishDate(idea.createdAt)}${projectWords(idea)} (ideaId: ${idea.id})`;
}

/** The ideas waiting, one line each, newest first. */
export function describeIdeas(ideas: Idea[]): string {
	if (ideas.length === 0) return noIdeasWaiting;
	return ['Ideas, the stage before a project, newest first:', ...ideas.map(ideaLine)].join('\n');
}

/** One idea in full. */
export function describeIdea(idea: Idea): string {
	const detailLines = idea.details === '' ? ['No detailed information yet.'] : ['Detailed information:', idea.details];
	return [ideaLine(idea), '', ...detailLines].join('\n');
}
