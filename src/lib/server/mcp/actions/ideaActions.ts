import { objectSchema } from '../actionTypes';
import { addIdeaRun, deleteIdeaRun, listIdeasRun, moveIdeaRun, moveProjectToIdeasRun, promoteIdeaRun, readIdeaRun, updateIdeaRun } from './ideaRuns';
import { ideaCategoryField, ideaCategoryFilterField, ideaIdField, ideaMoveCategoryField, ideaMoveField, ideaProjectIdField, ideaTextFields, movedIdeaTextFields } from './ideaSchemas';
import type { McpAction } from '../actionTypes';

const ideaOnly = objectSchema({ ideaId: ideaIdField }, ['ideaId']);
const newIdea = objectSchema({ ...ideaTextFields, category: ideaCategoryField }, ['summary', 'category']);
const changedIdea = objectSchema({ ideaId: ideaIdField, ...ideaTextFields, category: ideaCategoryField }, ['ideaId']);
const movedIdea = objectSchema({ ideaId: ideaIdField, move: ideaMoveField, category: ideaMoveCategoryField }, ['ideaId', 'move']);
const movedProject = objectSchema({ projectId: ideaProjectIdField, category: ideaCategoryField, ...movedIdeaTextFields }, ['projectId', 'category']);
const ideaGuidance =
	'An idea is the stage before a project: a summary, its detailed information and the kind of software it would be. ' +
	'It has no goals and no tasks, and nothing is built from it until it is promoted. Write it in the words of whoever had it.';
const movingGuidance =
	'Move a project only when the person names it: it leaves every list of projects, and its goals, tasks and history are kept ' +
	'for the day the idea is promoted. Only a project on hold moves, so put it on hold first with update_project_details.';

const reading = { area: 'projects', audience: 'staff', isWrite: false } as const;
const writing = { area: 'projects', audience: 'staff', isWrite: true, guidance: ideaGuidance } as const;

export const ideaActions: McpAction[] = [
	{ ...reading, name: 'list_ideas', summary: 'list the ideas waiting, the stage before a project, in priority order with the next best first: each with its rank, summary, category and who had it — all of them, or one category ranked within itself', inputSchema: objectSchema({ category: ideaCategoryFilterField }), run: listIdeasRun },
	{ ...reading, name: 'read_idea', summary: 'read one idea in full: its summary, its category, its detailed information and the project it holds when it was one', inputSchema: ideaOnly, run: readIdeaRun },
	{ ...writing, name: 'add_idea', summary: 'keep a new idea: its summary, its detailed information and the kind of software it would be', inputSchema: newIdea, run: addIdeaRun },
	{ ...writing, name: 'update_idea', summary: 'rewrite an idea’s summary, detailed information or category; what is left out stays as it was', inputSchema: changedIdea, run: updateIdeaRun },
	{ ...writing, name: 'delete_idea', summary: 'delete an idea for good; one that was a project holds that project’s work and is refused', inputSchema: ideaOnly, run: deleteIdeaRun },
	{ ...writing, guidance: movingGuidance, name: 'move_project_to_ideas', summary: 'move a project on hold to Ideas, so it leaves the lists of projects and waits as an idea with everything it holds kept', inputSchema: movedProject, run: moveProjectToIdeasRun },
	{ ...writing, name: 'move_idea', summary: 'move an idea in the priority ranking: up, down or to the top, among all the ideas or within its category', inputSchema: movedIdea, run: moveIdeaRun },
	{ ...writing, name: 'promote_idea', summary: 'promote an idea to a project in Scoping: the project it was comes back as it was, and a new idea becomes a new project of yours', inputSchema: ideaOnly, run: promoteIdeaRun }
];
