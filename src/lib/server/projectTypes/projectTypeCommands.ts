import { getAllProjectTypes, projectTypesTable } from './getAllProjectTypes';
import { findProjectType } from '$lib/data/projectTypes/projectType';
import { projectHasNoType, unknownProjectType } from '$lib/data/projectTypes/projectTypeWords';
import type { Project } from '$lib/server/projects/projectRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

const noType = '';

/** Gives the project the type the key names, or none for an empty key; answers why not when no type has that key. */
export async function setProjectType(supabase: SupabaseClient, project: Project, typeKey: string): Promise<string | null> {
	const chosenKey = typeKey === noType ? null : typeKey;
	if (chosenKey === project.projectType) return null;
	const isUnknownType = chosenKey !== null && !(await isKnownType(supabase, chosenKey));
	if (isUnknownType) return unknownProjectType;
	const { error } = await supabase.from('projects').update({ project_type: chosenKey }).eq('id', project.id);
	if (error) throw error;
	return null;
}

/** Makes the project the reference of its own type: the one whose copy wins when two products of the type disagree. */
export async function makeReferenceOfType(supabase: SupabaseClient, project: Project): Promise<string | null> {
	if (project.projectType === null) return projectHasNoType;
	const { error } = await supabase
		.from(projectTypesTable)
		.update({ reference_project_id: project.id })
		.eq('key', project.projectType);
	if (error) throw error;
	return null;
}

async function isKnownType(supabase: SupabaseClient, typeKey: string): Promise<boolean> {
	const types = await getAllProjectTypes(supabase);
	return findProjectType(types, typeKey) !== null;
}
