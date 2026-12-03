import type { SupabaseClient } from '@supabase/supabase-js';
import { loadNetworkLinks } from './loadNetworkLinks';
import { namePlaces } from './namePlaces';
import { warmestRoute } from '$lib/data/networkRoute';
import type { NamedRoute } from './readNetwork';

/** The shortest route from one of our own people to any of the places given, every place on it named; null when none reaches. */
export async function warmestNamedRoute(supabase: SupabaseClient, targets: string[]): Promise<NamedRoute | null> {
	if (targets.length === 0) return null;
	const { links, ours } = await loadNetworkLinks(supabase);
	const found = warmestRoute(links, ours, targets);
	if (found === null) return null;
	const names = await namePlaces(supabase, [found.start, ...found.steps.map((step) => step.reached)]);
	return { ...found, names };
}
