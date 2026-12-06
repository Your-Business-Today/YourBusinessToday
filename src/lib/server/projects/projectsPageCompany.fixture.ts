import type { FramePicks } from '$lib/components/frame/framePicks';
import type { ListedProject } from './getProjectsForUser';
import type { McpCaller } from '$lib/server/mcp/resolveMcpCaller';
import type { OwingPerson } from '$lib/server/owed/owingPerson';
import type { SupabaseClient } from '@supabase/supabase-js';

type InventedProject = { id: string; name: string; organisationId: string };

const ines = { id: 'ines', name: 'Ines Marlow', email: 'ines@example.com' };
const asker = { id: 'odran', name: 'Odran Pike', email: 'odran@example.com' };
export const fernhill = { id: '7a2b3c4d-0000-4000-8000-000000000001', name: 'Fernhill Dairy' };
export const quayside = { id: '7a2b3c4d-0000-4000-8000-000000000002', name: 'Quayside Lettings' };
export const stranger = { id: '7a2b3c4d-0000-4000-8000-0000000000ff', name: 'Someone Else Trading' };
const reachableCompanies = [fernhill, quayside];
const parlour = { id: 'fernhill-parlour', name: 'Milking Parlour', organisationId: fernhill.id };
const ledger = { id: 'quayside-ledger', name: 'Rent Ledger', organisationId: quayside.id };
const strangerYard = { id: 'stranger-yard', name: 'Yard', organisationId: stranger.id };
const reachedProjects = [parlour, ledger];
const everyProject = [...reachedProjects, strangerYard];

function askRow(taskId: string, title: string, project: InventedProject, awaitingId: string, createdAt: string) {
	const task = { id: taskId, title, status: 'in_progress', project_id: project.id, projects: { name: project.name } };
	const awaiting = { awaiting_account_id: awaitingId, awaiting_kind: 'person', ask_kind: 'information', picked_up_at: null };
	const message = { id: `ask-${taskId}`, goal_id: null, task_id: taskId, author_account_id: asker.id, body: `About ${title}?` };
	return { ...message, ...awaiting, is_internal: false, posted_via: 'claude', created_at: createdAt, tasks: task };
}

const askRows = [
	askRow('churn', 'Choose the churn supplier', parlour, ines.id, '2026-12-01T09:00:00Z'),
	askRow('deposit', 'Return the deposit', ledger, ines.id, '2026-12-01T10:00:00Z'),
	askRow('boiler', 'Service the boiler', ledger, ines.id, '2026-12-02T09:00:00Z'),
	askRow('feed', 'Order the feed', parlour, asker.id, '2026-12-02T10:00:00Z')
];

function taskRowOf(row: (typeof askRows)[number]) {
	const { tasks } = row;
	const project = everyProject.find((each) => each.id === tasks.project_id);
	return { ...tasks, kind: 'work', department: 'development', projects: { name: project?.name, organisation_id: project?.organisationId } };
}

const taskRows = askRows.map(taskRowOf);
const tasksMatching = async (_: string, ids: string[]) => ({ data: taskRows.filter((row) => ids.includes(row.id)), error: null });

export const siteSupabase = { from: () => ({ select: () => ({ in: tasksMatching }) }) } as unknown as SupabaseClient;
export const personId = ines.id;
export const person: OwingPerson = { accountId: ines.id, accountIds: [ines.id], titleName: null };
export const listedProjects = everyProject.map(({ id, name, organisationId }) => ({ id, name, organisationId }) as ListedProject);
export const companyChoices = reachableCompanies;

export const caller = {
	accountId: ines.id,
	isStaff: false,
	ownedProjectIds: reachedProjects.map((project) => project.id),
	memberProjectIds: [],
	organisationMemberships: reachableCompanies.map((company) => ({ organisationId: company.id, accountId: ines.id, isManager: false })),
	supabase: {}
} as unknown as McpCaller;

export function sideBarPicking(company: typeof fernhill | null): FramePicks | null {
	if (company === null) return null;
	const picks = { organisations: reachableCompanies, pickedOrganisationId: company.id, projects: [], pickedProjectId: null };
	return { ...picks, organisationLinks: [], moduleLinks: [], homePath: null };
}

export const questionRowsModule = { getOpenQuestionRows: async (_: unknown, accountId: string) => askRows.filter((row) => row.awaiting_account_id === accountId) };
export const accountsModule = { getAccountsById: async (_: unknown, ids: string[]) => [ines, asker].filter((account) => ids.includes(account.id)) };
export const organisationModule = { getOrganisation: async (_: unknown, id: string) => reachableCompanies.find((company) => company.id === id) ?? null };
export const underModule = { getProjectsUnderOrganisations: async (_: unknown, ids: string[]) => everyProject.filter((project) => ids.includes(project.organisationId)) };
export const reachModule = { getReachableProjectIds: async () => reachedProjects.map((project) => project.id) };
export const assignedModule = { getAssignedTasks: async () => [] };
export const followUpsModule = { getTasksToFollowUp: async () => [] };
export const namingModule = { getTasksNamingPerson: async () => [] };
export const todosModule = { getTodosOwnedBy: async () => [] };
export const theirMoveModule = { getTasksAtTheirMove: async (_: unknown, __: unknown, assigned: unknown[], followUps: unknown[]) => ({ assigned, followUps }) };
