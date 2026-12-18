import { vi } from 'vitest';
import { taskOn } from '$lib/server/projects/globalTask.fixture';
import type { Todo } from '$lib/server/todos/todoRecord';
import type { WaitingQuestion } from '$lib/server/conversations/waitingQuestion';

vi.mock('$lib/server/notifications/getUnreadOnTasks', () => ({ getUnreadOnTasks: async () => new Map() }));

export const mira = { id: 'mira', name: 'Mira Okafor', email: 'mira@example.com' };
export const tomas = { id: 'tomas', name: 'Tomas Vell', email: 'tomas@example.com' };
export const ledgerline = { id: '7a1c2d3e-0000-4000-8000-000000000001', name: 'Ledgerline Joinery' };
export const harbourview = { id: '7a1c2d3e-0000-4000-8000-000000000002', name: 'Harbourview Bakery' };
export const stranger = { id: '7a1c2d3e-0000-4000-8000-0000000000ff', name: 'Somebody Else Ltd' };
const companies = [ledgerline, harbourview];
const workshop = { id: 'ledger-workshop', name: 'Workshop Portal', organisation: ledgerline };
const shop = { id: 'harbour-shop', name: 'Shop Site', organisation: harbourview };
const projects = [workshop, shop];
type Project = typeof workshop;

type Standing = { owned: string[]; member: string[]; companies: (typeof ledgerline)[] };
const standings: Record<string, Standing> = {
	mira: { owned: [workshop.id, shop.id], member: [], companies },
	tomas: { owned: [], member: [shop.id], companies: [harbourview] }
};

function askOn(project: Project, id: string, title: string, waitingOn: string, askKind: string): WaitingQuestion {
	const subject = { subjectKind: 'task', subjectId: id, subjectTitle: title, taskStatus: 'in_progress', projectId: project.id, projectName: project.name };
	const ask = { id: `ask-${id}`, goalId: null, taskId: id, authorAccountId: tomas.id, body: `About ${title}?`, askKind, isInternal: false, postedVia: 'site', pickedUpAt: null };
	return { ...ask, ...subject, awaiting: { accountId: waitingOn, kind: 'person' }, createdAt: '2026-12-01T09:00:00Z' } as WaitingQuestion;
}

function todo(id: string, title: string, project: Project | null, company: typeof ledgerline | null): Todo {
	const place = { projectId: project?.id ?? null, projectName: project?.name ?? null, taskId: null, taskTitle: null };
	const carried = { organisationId: company?.id ?? null, organisationName: company?.name ?? null };
	return { id, ownerAccountId: mira.id, title, notes: null, status: 'to_do', dueDate: null, createdBy: mira.id, createdAt: '2026-12-01T08:00:00Z', completedAt: null, ...place, ...carried } as Todo;
}

const questions = [askOn(workshop, 'timber', 'Choose the timber supplier', mira.id, 'information'), askOn(shop, 'oven', 'Connect the oven thermometer', mira.id, 'setup'), askOn(shop, 'flour', 'Order the flour', tomas.id, 'information')];
const assigned = [taskOn(shop, 'lease', 'Renew the shop lease')];
const followUps = [taskOn(workshop, 'vice', 'FIX: bench vice slips')];
const named = [taskOn(shop, 'sign', 'Mira to sign the insurance renewal')];
const goals = [{ id: 'second-shop', title: 'Open a second shop', projectId: shop.id, projectName: shop.name, createdAt: '2026-11-01T00:00:00Z' }];
const todos = [todo('glue', 'Buy wood glue', workshop, null), todo('hygiene', 'Renew the food hygiene certificate', null, harbourview), todo('dentist', 'Book the dentist', null, null)];
const inputRequest = { id: 'cut-list', documentId: 'cut-list-doc', askedOf: mira.id, askedBy: tomas.id, question: 'Which oak?', answer: null, answeredAt: null, createdAt: '2026-11-02T00:00:00Z' };
const keptDocument = { document: { title: 'Cut list', owner: { kind: 'project', id: workshop.id } }, reached: { name: workshop.name } };
const said = [{ reason: 'answer', subjectKind: 'task', subjectId: 'vice', subjectTitle: 'FIX: bench vice slips', taskStatus: 'done', projectId: workshop.id, projectName: workshop.name, authorAccountId: tomas.id, authorName: tomas.name, body: 'Mira, fixed.', createdAt: '2026-12-02T09:00:00Z', latestId: 'said-vice', count: 1 }];
const isOn = (projectIds: string[]) => (record: { projectId: string }) => projectIds.includes(record.projectId);
const isMira = (accountId: string) => accountId === mira.id;
const ifMira = <Found>(accountId: string, found: Found[]) => (isMira(accountId) ? found : []);
const organisationOf = (projectId: string) => projects.find((project) => project.id === projectId)?.organisation ?? null;

export async function standingOf(_: unknown, accountId: string) {
	const { owned, member, companies: memberOf } = standings[accountId];
	const organisationMemberships = memberOf.map((company) => ({ organisationId: company.id, accountId, isManager: false }));
	return { accountId, email: '', isAdmin: false, isStaff: false, ownedProjectIds: owned, memberProjectIds: member, organisationMemberships };
}

export const standingModule = { resolveAccountStanding: standingOf };
export const serviceModule = { supabaseServiceClient: () => ({}) };
export const pickableModule = { getPickableOrganisations: async () => companies };
export const questionsModule = { getQuestionsWaitingOn: async (_: unknown, accountId: string) => questions.filter(({ awaiting }) => awaiting?.accountId === accountId) };
export const assignedModule = { getAssignedTasks: async (_: unknown, accountId: string) => ifMira(accountId, assigned) };
export const followUpsModule = { getTasksToFollowUp: async (_: unknown, accountId: string, ids: string[]) => ifMira(accountId, followUps).filter(isOn(ids)) };
export const namingModule = { getTasksNamingPerson: async (_: unknown, ids: string[], name: string) => named.filter(isOn(ids)).filter((task) => task.title.startsWith(name)) };
export const todosModule = { getTodosOwnedBy: async (_: unknown, accountId: string) => ifMira(accountId, todos) };
export const theirMoveModule = { getTasksAtTheirMove: async (_: unknown, __: unknown, mine: unknown[], back: unknown[]) => ({ assigned: mine, followUps: back }) };
export const owingModule = { getOwingPerson: async (_: unknown, accountId: string) => ({ accountId, accountIds: [accountId], titleName: isMira(accountId) ? 'Mira' : 'Tomas' }) };
export const accountsModule = { getAccountsById: async (_: unknown, ids: string[]) => [mira, tomas].filter((account) => ids.includes(account.id)) };
export const latestModule = { getLatestMessageOnTasks: async () => new Map() };
export const goalsModule = { getTasklessGoalsRaisedBy: async (_: unknown, ids: string[], accountId: string) => ifMira(accountId, goals).filter(isOn(ids)) };
export const inputModule = { readInputWaitingOn: async (_: unknown, accountId: string) => ifMira(accountId, [inputRequest]) };
export const documentModule = { reachableDocument: async () => keptDocument };
export const organisationModule = { getOrganisation: async (_: unknown, id: string) => companies.find((organisation) => organisation.id === id) ?? null };
export const underModule = { getProjectsUnderOrganisations: async (_: unknown, ids: string[]) => projects.filter(({ organisation }) => ids.includes(organisation.id)) };
export const organisationsOfModule = { getOrganisationsOfProjects: async (_: unknown, ids: string[]) => new Map(ids.map((id) => [id, organisationOf(id)])) };
type SaidReading = { person: { accountId: string }; projectIds: string[] };
export const saidModule = { getSaidToPerson: async (_: unknown, { person, projectIds }: SaidReading) => ifMira(person.accountId, said).filter(isOn(projectIds)) };
