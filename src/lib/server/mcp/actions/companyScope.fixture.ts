import { parseTaskRecord } from '$lib/server/projects/taskRecord';
import type { GlobalTask } from '$lib/server/projects/getGlobalTaskPage';
import type { McpCaller } from '../resolveMcpCaller';
import type { Todo } from '$lib/server/todos/todoRecord';
import type { WaitingQuestion } from '$lib/server/conversations/waitingQuestion';

const mira = { id: 'mira', name: 'Mira Okafor', email: 'mira@example.com' };
const tomas = { id: 'tomas', name: 'Tomas Vell', email: 'tomas@example.com' };
export const ledgerline = { id: '6f1c2d3e-0000-4000-8000-000000000001', name: 'Ledgerline Joinery' };
export const harbourview = { id: '6f1c2d3e-0000-4000-8000-000000000002', name: 'Harbourview Bakery' };
export const kilnworks = { id: '6f1c2d3e-0000-4000-8000-000000000003', name: 'Kilnworks Pottery' };
const companies = [ledgerline, harbourview, kilnworks];
const workshop = { id: 'ledger-workshop', name: 'Workshop Portal', organisation: ledgerline };
const shop = { id: 'harbour-shop', name: 'Shop Site', organisation: harbourview };
const projects = [workshop, shop];

export const caller = {
	accountId: mira.id,
	isStaff: false,
	ownedProjectIds: projects.map((project) => project.id),
	memberProjectIds: [],
	organisationMemberships: companies.map((organisation) => ({ organisationId: organisation.id, accountId: mira.id, isManager: true })),
	supabase: {}
} as unknown as McpCaller;

function askOn(project: typeof workshop, id: string, title: string, waitingOn: string): WaitingQuestion {
	const awaiting = { accountId: waitingOn, kind: 'person' };
	const subject = { subjectKind: 'task', subjectId: id, subjectTitle: title, taskStatus: 'in_progress' };
	const ask = { id: `ask-${id}`, goalId: null, taskId: id, authorAccountId: mira.id, body: `About ${title}?`, askKind: 'information' };
	return { ...ask, ...subject, awaiting, isInternal: false, postedVia: 'claude', pickedUpAt: null, createdAt: '2026-12-01T09:00:00Z', projectId: project.id, projectName: project.name } as WaitingQuestion;
}

function taskOn(project: typeof workshop, id: string, title: string): GlobalTask {
	const row = { id, title, status: 'backlog', kind: 'work', department: 'administration', project_id: project.id };
	return { ...parseTaskRecord(row), projectName: project.name, projectOwnerId: null, requesterName: null, waitsFor: null };
}

function todo(id: string, title: string, project: typeof workshop | null, company: typeof ledgerline | null = null): Todo {
	const carried = { organisationId: company?.id ?? null, organisationName: company?.name ?? null };
	const place = { projectId: project?.id ?? null, projectName: project?.name ?? null, taskId: null, taskTitle: null, ...carried };
	return { id, ownerAccountId: mira.id, title, notes: null, status: 'to_do', dueDate: null, createdBy: mira.id, createdAt: '2026-12-01T08:00:00Z', completedAt: null, ...place } as Todo;
}

const questions = [askOn(workshop, 'timber', 'Choose the timber supplier', mira.id), askOn(shop, 'oven', 'Service the oven', mira.id), askOn(shop, 'flour', 'Order the flour', tomas.id)];
const assignedTo = new Map([[mira.id, [taskOn(shop, 'lease', 'Renew the shop lease')]]]);
const companyTodos = [todo('hygiene', 'Renew the food hygiene certificate', null, harbourview), todo('glaze', 'Order glaze samples', null, kilnworks)];
const todos = [todo('glue', 'Buy wood glue', workshop), todo('dentist', 'Book the dentist', null), ...companyTodos];
const organisationOf = (projectId: string) => projects.find((project) => project.id === projectId)?.organisation ?? null;

export const questionsModule = { getQuestionsWaitingOn: async (_: unknown, accountId: string) => questions.filter(({ awaiting }) => awaiting?.accountId === accountId) };
export const assignedModule = { getAssignedTasks: async (_: unknown, accountId: string) => assignedTo.get(accountId) ?? [] };
export const followUpsModule = { getTasksToFollowUp: async () => [] };
export const namingModule = { getTasksNamingPerson: async () => [] };
export const todosModule = { getTodosOwnedBy: async (_: unknown, accountId: string) => todos.filter((each) => each.ownerAccountId === accountId) };
export const theirMoveModule = { getTasksAtTheirMove: async (_: unknown, __: unknown, assigned: unknown[], followUps: unknown[]) => ({ assigned, followUps }) };
export const owingModule = { getOwingPerson: async (_: unknown, accountId: string) => ({ accountId, accountIds: [accountId], titleName: accountId === mira.id ? 'Mira' : 'Tomas' }) };
export const peopleModule = { getOtherPeopleOnProjects: async () => ({ people: [{ accountId: tomas.id, accountIds: [tomas.id], titleName: 'Tomas' }], accounts: [tomas] }) };
export const accountsModule = { getAccountsById: async (_: unknown, ids: string[]) => [mira, tomas].filter((account) => ids.includes(account.id)) };
export const latestModule = { getLatestMessageOnTasks: async () => new Map() };
export const goalsModule = { getTasklessGoalsRaisedBy: async () => [] };
export const documentInputModule = { readInputWaitingOn: async () => [] };
export const organisationModule = { getOrganisation: async (_: unknown, id: string) => companies.find((organisation) => organisation.id === id) ?? null };
export const underModule = { getProjectsUnderOrganisations: async (_: unknown, ids: string[]) => projects.filter(({ organisation }) => ids.includes(organisation.id)) };
export const organisationsOfModule = { getOrganisationsOfProjects: async (_: unknown, ids: string[]) => new Map(ids.map((id) => [id, organisationOf(id)])) };
