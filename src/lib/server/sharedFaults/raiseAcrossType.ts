import { createTask, type NewTaskSeed } from '$lib/server/projects/createTask';
import { getAllProjectTypes } from '$lib/server/projectTypes/getAllProjectTypes';
import { projectTypeNameOf } from '$lib/data/projectTypes/projectType';
import { siblingFixDetails, statusesTakingSharedFixes } from '$lib/data/sharedFaults/sharedFault';
import { parseProjectRecord, type Project } from '$lib/server/projects/projectRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A product the shared FIX was raised on, with the task it was raised as. */
export type RaisedSibling = { projectName: string; taskId: string };

/**
 * Raises the FIX just raised on the project on every other active product of its type, each with the same
 * details and its own repository named, and links them all as one shared fault.
 */
export async function raiseAcrossType(
	supabase: SupabaseClient,
	project: Project,
	first: { taskId: string; seed: NewTaskSeed },
	createdBy: string
): Promise<RaisedSibling[]> {
	const typeName = await nameOfType(supabase, project.projectType);
	const products = await otherActiveProductsOfType(supabase, project);
	const raised: RaisedSibling[] = [];
	for (const product of products) {
		const seed = siblingSeed(first.seed, product, typeName);
		raised.push({ projectName: product.name, taskId: await createTask(supabase, product.id, seed, createdBy) });
	}
	await linkAsOneFault(supabase, first.taskId, raised.map((sibling) => sibling.taskId));
	return raised;
}

function siblingSeed(seed: NewTaskSeed, product: Project, typeName: string): NewTaskSeed {
	return {
		title: seed.title,
		details: siblingFixDetails(seed.details, product, typeName),
		dueDate: seed.dueDate,
		parentTaskId: null,
		waitsForTaskId: null,
		goalId: null,
		kind: seed.kind,
		department: seed.department,
		autocomplete: seed.autocomplete
	};
}

async function nameOfType(supabase: SupabaseClient, typeKey: string | null): Promise<string> {
	const types = await getAllProjectTypes(supabase);
	return projectTypeNameOf(types, { projectType: typeKey }) ?? '';
}

async function otherActiveProductsOfType(supabase: SupabaseClient, project: Project): Promise<Project[]> {
	const { data, error } = await supabase
		.from('projects')
		.select('*')
		.eq('project_type', project.projectType)
		.in('status', statusesTakingSharedFixes)
		.neq('id', project.id)
		.order('name');
	if (error) throw error;
	return (data as Record<string, unknown>[]).map(parseProjectRecord);
}

async function linkAsOneFault(supabase: SupabaseClient, firstTaskId: string, siblingTaskIds: string[]): Promise<void> {
	const { error } = await supabase
		.from('tasks')
		.update({ shared_fault_id: firstTaskId })
		.in('id', [firstTaskId, ...siblingTaskIds]);
	if (error) throw error;
}
