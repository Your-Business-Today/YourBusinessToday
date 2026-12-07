import { findKeptVideo } from '$lib/server/projectVideos/findProjectVideos';
import { noReachableProject, reachableProject } from '../projectAccess';
import { noSuchVideo } from './describeProjectVideos';
import { readText } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** The video the input names, with the project it is kept on, or why the caller cannot reach it. */
export async function keptProjectVideo(caller: McpCaller, input: Record<string, unknown>) {
	const project = await reachableProject(caller, readText(input, 'projectId'));
	if (project === null) return noReachableProject;
	const video = await findKeptVideo(caller.supabase, project.id, readText(input, 'videoId'));
	if (video === null) return noSuchVideo;
	return { project, video };
}
