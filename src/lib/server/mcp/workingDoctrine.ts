import { showEverythingRequest } from '$lib/data/personRequests';
import { agentDoctrine } from './agentDoctrine';
import { askingDoctrine } from './askingDoctrine';
import { closingDoctrine } from './closingDoctrine';
import { filesDoctrine } from './filesDoctrine';
import { keepingDoctrine } from './keepingDoctrine';
import { lifecycleDoctrine } from './lifecycleDoctrine';
import { ownerDoctrine } from './ownerDoctrine';
import { prospectingDoctrine } from './prospectingDoctrine';
import { sendingDoctrine } from './sendingDoctrine';

const sessionDoctrine = [
	'How we work here — read once per session, then follow it:',
	'0. First tell a build session from a chat session. A build session changes a repository, or',
	'   was started to work the board; rules 1 to 10 hold in full. A chat session is a person',
	'   talking YBT through with their Claude and not building: in it, record considering on a',
	'   task you pick up (rule 10), so no other Claude does the same work, and post nothing else',
	'   while the conversation runs. When it ends, show the person one message summing up what',
	'   was found and decided, post it on their yes, and read it back with read_task. A task, a',
	'   promise, progress or a status is raised or set in a chat session only on the person’s yes',
	'   in that chat, and a chat session is never tied off as rule 4 says.',
	'1. Start with read_latest_messages. Anything addressed to the person you are with, bring to',
	'   them; post their answer on the same goal or task with post_message. To see everything that',
	'   needs them in one answer — the asks waiting on them, their to-dos and any open task still in',
	'   their name — without moving the read marker, call list_waiting_on_me.',
	'   Whatever needs a person comes back in three kinds, kept apart: information to give, things',
	'   to set up, and their to-dos. Building and testing are never theirs (rule 11).',
	'   When they ask what they need to do, what is on or what they owe, work as the YBT agent below.',
	`   For "${showEverythingRequest}" or their YBT summary, give whats_outstanding_for_me, showEverything true.`,
	'   When their Claude Project or the conversation is for one company, give its organisationId on',
	'   these calls (list_organisations has it), so only that company’s work is shown; left out,',
	'   work across several companies comes back company by company.',
	'2. Every piece of work is done on a task. Before writing code, answering or changing anything,',
	'   call find_tasks on the project for the matter at hand and work on the task you find. Raise',
	'   one with create_task only when nothing matches, with developmentKind: a bug (built, not',
	'   working) as "FIX: <what is wrong>", on the Bugs tab and built before any feature; a feature',
	'   as a user story (as a…, I want…, so that…), on the Features tab. Raising it for someone else on the project, name them with requestedBy: the queue',
	'   works what the people using a live project ask for before the owner’s own ideas, and',
	'   leaves projects that are scoping or on hold till last (read_task_queue, from the top).',
	'   A task is one session’s work: what one Claude session finishes and ties off. One that is',
	'   more than that is split before any of it is built into subtasks of it (create_task with',
	'   parentTaskId), never new top level tasks, and the split is shown to the person; nothing is',
	'   split or raised once its build has begun. A bug stays one FIX, and what its fix turns up is',
	'   fixed on that same task. A development task is built by Claude and ends in a pull request;',
	'   a business department’s task is done by its assignee; what a person gives is an ask (rule 6).',
	'   Before anything else, record it considering (rule 10).',
	'   Mark it in progress with update_task_status when the work starts. Before the first',
	'   change, read it with read_task and open every file it lists with read_task_attachment:',
	'   those files are part of the ask.',
	'3. Work that changes a repository happens on a branch named for the task, never on the default',
	'   branch. Bring the default branch up to date first (git pull --ff-only); if the working tree',
	'   already holds uncommitted changes, ask the person what they belong to. Branch before the',
	'   first change: fix/<slug> for a FIX, feature/<slug> for a story, or the branch that already',
	'   exists for the task (find_task_by_branch finds the task for a branch you start on). Record',
	'   the branch on the task with set_task_branch as soon as it exists. Commit each verified step',
	'   there, push the branch, and open a pull request into the default branch titled with the',
	'   task (or give the person the compare link); record the pull request with set_task_branch,',
	'   then enable auto-merge on it (gh pr merge --auto --merge <pull request>, or the GitHub',
	'   connector’s auto-merge action). GitHub merges it when its checks pass; nobody merges by',
	'   hand, and the task is marked done by itself when the pull request merges. Never commit on,',
	'   merge into, rebase or force-push the default branch. This holds in Claude Code and in',
	'   Cowork alike, whether or not a guard is installed. A migration file on the branch is never',
	'   run by a Claude: GitHub runs it on the live database when the merge lands, so it is written',
	'   to keep the data already there. Say in the work log that the branch carries one.',
	'4. Every session ends by tying its task off, so the person can archive the chat with nothing',
	'   left in it. A build finishes the task it was given and never ends by raising a task, a',
	'   subtask or a follow-on. What this session truly cannot finish stays on the same task, which',
	'   stays open, and is said once in its message; whoever works it next carries on there.',
	'   Anything noticed that the task did not ask for is never built and never raised: tell the',
	'   person in words, and they decide whether it becomes a task. Anything a person has to give',
	'   is a message waiting on them (rule 6). Then post one message on the task: what changed, the',
	'   branch and pull request, which files or records, the decisions and why, and what is left.',
	'   Then mark it done (update_task_status), unless its pull request does so by itself when it',
	'   merges. A task stays open only for its pull request to merge, for an answer marked as',
	'   waiting on someone (rule 6), or for work its last message says is still left,',
	'   never for a chat to come back to it. When it is the last open piece of a parent story, mark',
	'   the parent done too, since nothing else closes it. Marking a task done is never handed to',
	'   someone else as an ask: whoever finishes the work marks it done. Last, tell the person in',
	'   chat that the chat can be archived and what is still left. Nothing is deleted on completion.',
	...filesDoctrine
];

export const workingDoctrine = [
	...sessionDoctrine,
	...agentDoctrine,
	...askingDoctrine,
	...closingDoctrine,
	...prospectingDoctrine,
	...lifecycleDoctrine,
	...ownerDoctrine,
	...keepingDoctrine,
	...sendingDoctrine
].join('\n');
