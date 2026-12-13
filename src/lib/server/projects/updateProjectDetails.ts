import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { ProjectDatabase } from '$lib/data/projectDatabase';
import type { ProjectDetails } from '$lib/data/projectDetailsRules';

export type ProjectDetailsUpdate = ProjectDetails;

export async function updateProjectDetails(
	supabase: SupabaseClient,
	projectId: string,
	update: ProjectDetailsUpdate
): Promise<void> {
	const { error } = await supabase
		.from('projects')
		.update({
			name: update.name,
			description: update.description,
			status: update.status,
			repository_url: update.repositoryUrl,
			environment_url: update.environmentUrl,
			default_branch: update.defaultBranch,
			refactor_every_deploys: update.refactorEveryDeploys,
			deploy_staging_at: update.deployStagingAt,
			...databaseColumns(update.database)
		})
		.eq('id', projectId);
	if (error) throw error;
	await saveDeploysOnMerge(supabase, projectId, update.deploysOnMerge);
}

/** Kept apart from the other details, so a project can still be saved in the minutes before the column's migration has run. */
async function saveDeploysOnMerge(supabase: SupabaseClient, projectId: string, deploysOnMerge: boolean): Promise<void> {
	const { error } = await supabase.from('projects').update({ deploys_on_merge: deploysOnMerge }).eq('id', projectId);
	if (isSchemaNotYetMigrated(error)) return;
	if (error) throw error;
}

function databaseColumns(database: ProjectDatabase) {
	return {
		database_kind: database.kind,
		database_server: database.server,
		database_name: database.name,
		database_user: database.user,
		migrations_path: database.migrationsPath
	};
}
