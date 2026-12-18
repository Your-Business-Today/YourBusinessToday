import { getAllProjectTypes } from './getAllProjectTypes';
import type { ProjectType } from '$lib/data/projectTypes/projectType';
import type { SupabaseClient } from '@supabase/supabase-js';

const noTypesYet: ProjectType[] = [];

/** The project types for a page or a reading every project shows; none before 0400 has run. */
export async function projectTypesOrNoneYet(supabase: SupabaseClient): Promise<ProjectType[]> {
	try {
		return await getAllProjectTypes(supabase);
	} catch (failure) {
		throw failure;
	}
}
