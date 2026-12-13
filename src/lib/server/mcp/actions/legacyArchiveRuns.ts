import { canReachProject, noReachableProject, reachableProject } from '../projectAccess';
import { describeArrivals, describeFinishing, describeGrant } from './describeLegacyArchiveProgress';
import { describeRowLoading } from './describeLegacyArchiveRowLoading';
import { archiveRowLoadingStoreFor } from '$lib/server/legacyArchives/supabaseArchiveRowLoading';
import { isFinished } from '$lib/server/legacyArchives/legacyArchiveRecord';
import { loadingClockFromNow, loadLegacyArchiveRows } from '$lib/server/legacyArchives/loadLegacyArchiveRows';
import { describeStart, legacyArchiveActionNames, noReachableArchive } from './describeLegacyArchive';
import { finishLegacyArchive } from '$lib/server/legacyArchives/finishLegacyArchive';
import { grantLegacyArchiveUploads } from '$lib/server/legacyArchives/grantLegacyArchiveUploads';
import { legacyArchiveStoreFor } from '$lib/server/legacyArchives/legacyArchiveStoreFor';
import { readText } from '../actionTypes';
import { recordLegacyArchiveArrivals } from '$lib/server/legacyArchives/recordLegacyArchiveArrivals';
import { startLegacyArchive } from '$lib/server/legacyArchives/startLegacyArchive';
import { validateArchiveStart } from '$lib/legacyArchives/validateArchiveStart';
import type { LegacyArchive } from '$lib/server/legacyArchives/legacyArchiveRecord';
import type { LegacyArchiveStore } from '$lib/server/legacyArchives/legacyArchiveStore';
import type { McpCaller } from '../resolveMcpCaller';

type Input = Record<string, unknown>;

type ArchiveStep = (store: LegacyArchiveStore, archive: LegacyArchive, caller: McpCaller) => Promise<string>;

/** Begins the archive of an export on a project the person is on, or finds the one begun for the same export. */
export async function startArchive(caller: McpCaller, input: Input): Promise<string> {
	const given = validateArchiveStart(input);
	if (typeof given === 'string') return `Not started: ${given}. Nothing was kept.`;
	const project = await reachableProject(caller, readText(input, 'projectId'));
	if (project === null) return noReachableProject;
	const store = legacyArchiveStoreFor(caller.supabase);
	const started = await startLegacyArchive(store, { projectId: project.id, accountId: caller.accountId }, given);
	return describeStart(started.archive, started.isNew, started.manifestUploadUrl);
}

export const grantUploads = onReachableArchive(async (store, archive) => describeGrant(archive, await grantLegacyArchiveUploads(store, archive)));

export const recordArrivals = onReachableArchive(async (store, archive) => describeArrivals(archive, await recordLegacyArchiveArrivals(store, archive)));

export const finishArchive = onReachableArchive(async (store, archive) => describeFinishing(archive, await finishLegacyArchive(store, archive)));

export const loadRows = onReachableArchive(async (_store, archive, caller) => {
	if (!isFinished(archive)) return `Not loaded: the archive is not finished. Call ${legacyArchiveActionNames.finish} with archiveId ${archive.id} first.`;
	const rowLoadingStore = archiveRowLoadingStoreFor(caller.supabase);
	return describeRowLoading(archive, await loadLegacyArchiveRows(rowLoadingStore, archive, loadingClockFromNow()));
});

function onReachableArchive(step: ArchiveStep): (caller: McpCaller, input: Input) => Promise<string> {
	return async (caller, input) => {
		const store = legacyArchiveStoreFor(caller.supabase);
		const archive = await store.readArchive(readText(input, 'archiveId'));
		if (archive === null || !canReachProject(caller, archive.projectId)) return noReachableArchive;
		return step(store, archive, caller);
	};
}
