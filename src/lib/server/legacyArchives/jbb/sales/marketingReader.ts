import type { SupabaseClient } from '@supabase/supabase-js';
import { keptBrochuresOf, keptMailshotsOf } from '$lib/legacyArchives/jbb/sales/marketingRecords';
import { taggedPhotoBlobRefsOf, taggedProjectsOf, withPhotoFiles } from '$lib/legacyArchives/jbb/sales/marketingTags';
import { ProjectTables } from '../projects/archivedProjectsReader';
import { ProgressTables, readFieldsOf, readFileIdsOf } from '../progress/progressTables';
import { SalesTables } from './salesTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const marketingTables = [
	SalesTables.marketingTags,
	SalesTables.mailshots,
	SalesTables.mailshotContents,
	SalesTables.brochures,
	SalesTables.brochureContents,
	ProjectTables.projects,
	ProgressTables.updates,
	ProgressTables.photos,
	SalesTables.programmeTasks
];

/** The Marketing page as the export kept it: the mailshots, the project brochures and the content tagged under each project. */
export async function readMarketingIn(supabase: SupabaseClient, archive: LegacyArchive) {
	const [tags, mailshots, mailshotContents, brochures, brochureContents, projects, updates, photos, tasks] = await Promise.all(
		marketingTables.map((table) => readFieldsOf(supabase, archive.id, table))
	);
	const projectNames = new Map(projects.map((project) => [project.ProjectId ?? '', project.Name ?? '']));
	const taggedProjects = taggedProjectsOf(tags, projectNames, { updates, photos, tasks });
	const fileIds = await readFileIdsOf(supabase, archive.id, taggedPhotoBlobRefsOf(taggedProjects));
	return {
		mailshots: keptMailshotsOf(mailshots, mailshotContents),
		brochures: keptBrochuresOf(brochures, brochureContents, projectNames),
		taggedProjects: withPhotoFiles(taggedProjects, fileIds)
	};
}

/** The Marketing page as it reads it. */
export type MarketingPage = Awaited<ReturnType<typeof readMarketingIn>>;
