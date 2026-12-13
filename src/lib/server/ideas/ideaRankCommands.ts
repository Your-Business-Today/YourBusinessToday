import { rankingAfterMove } from '$lib/data/ideas/ideaRanking';
import { ideaMoveFields } from '$lib/data/ideas/ideaRankFields';
import { ideaMoves, isIdeaCategory, isIdeaMove, type IdeaCategory } from '$lib/data/ideas/ideaRules';
import type { Idea } from '$lib/data/ideas/idea';
import type { KeptIdea } from './ideaCommands';
import { keepIdeaRanking } from './keepIdeaRows';
import { findIdeas } from './keptIdeas';
import { ideaCannotMove, unknownIdea } from './ideaWords';
import type { SupabaseClient } from '@supabase/supabase-js';

const unknownMove = `move must be one of ${ideaMoves.join(', ')}.`;
const unknownCategory = 'category names no category of idea. Leave it out to move the idea among all of them.';

function textOf(input: Record<string, unknown>, field: string): string {
	return String(input[field] ?? '').trim();
}

/** The category of the list the idea is moved in, null for every idea, or a refusal. */
function shownCategoryOf(input: Record<string, unknown>): IdeaCategory | null | string {
	const category = textOf(input, ideaMoveFields.category);
	if (category === '') return null;
	if (!isIdeaCategory(category)) return unknownCategory;
	return category;
}

function shownIdsOf(ideas: Idea[], category: IdeaCategory | null): string[] {
	const shown = category === null ? ideas : ideas.filter((idea) => idea.category === category);
	return shown.map((idea) => idea.id);
}

/** Moves a waiting idea up, down or to the top of the list as shown — every idea, or one category's — and renumbers the ranking. */
export async function moveIdeaInRanking(supabase: SupabaseClient, input: Record<string, unknown>): Promise<KeptIdea | string> {
	const [ideaId, move] = [ideaMoveFields.ideaId, ideaMoveFields.move].map((field) => textOf(input, field));
	if (!isIdeaMove(move)) return unknownMove;
	const category = shownCategoryOf(input);
	if (category !== null && !isIdeaCategory(category)) return category;
	const ideas = await findIdeas(supabase);
	const rankedIds = ideas.map((idea) => idea.id);
	if (!rankedIds.includes(ideaId)) return unknownIdea;
	const ranking = rankingAfterMove(rankedIds, shownIdsOf(ideas, category), ideaId, move);
	if (ranking === null) return ideaCannotMove;
	await keepIdeaRanking(supabase, ranking);
	return { ideaId };
}
