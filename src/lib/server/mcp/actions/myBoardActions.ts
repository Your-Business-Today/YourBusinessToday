import { describeMyBoard } from './describeMyBoard';
import { objectSchema } from '../actionTypes';
import { readMyBoard } from '$lib/server/myBoard/readMyBoard';
import type { McpAction } from '../actionTypes';

export const myBoardActions: McpAction[] = [
	{
		name: 'read_my_board',
		area: 'projects',
		audience: 'everyone',
		isWrite: false,
		summary:
			'your board: one line for every project you own or are on, whatever its status, and every idea you had — Bugs open, Waiting on people, Stalled, On track, On hold, Idea or Done — with who it waits on, the next step, and a finished project still holding open tasks',
		guidance:
			'Use it when the person asks where all their projects stand, for their board, or for a morning briefing across their work: ' +
			'it reads every project in one call, as the My board page shows it. Lead with what needs a look (bugs, waits, stalled), ' +
			'then name the done and idea lines only by count unless asked. read_project_state gives one project in depth.',
		inputSchema: objectSchema({}),
		run: async (caller) => describeMyBoard(await readMyBoard(caller.supabase, caller.accountId, new Date()))
	}
];
