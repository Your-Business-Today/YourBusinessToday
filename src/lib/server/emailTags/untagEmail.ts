import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Takes a tag off its email; answers whether a tag of that id was there to take. The email stays filed.
 * Row level security keeps it to the tags of the organisations the person is on.
 */
export async function untagEmail(supabase: SupabaseClient, tagId: string): Promise<boolean> {
	const { data, error } = await supabase.from('filed_email_tags').delete().eq('id', tagId).select('id');
	if (error) throw error;
	const removedTags = data as { id: string }[];
	return removedTags.length > 0;
}
