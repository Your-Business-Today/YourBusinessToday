import { vi } from 'vitest';

const { fixture } = vi.hoisted(() => ({ fixture: () => import('./companyScope.fixture') }));
vi.mock('$lib/server/projects/getSetAsideProjectIds', () => ({ getSetAsideProjectIds: async () => [] }));
vi.mock('$lib/server/conversations/getQuestionsWaitingOn', async () => (await fixture()).questionsModule);
vi.mock('$lib/server/projects/getAssignedTasks', async () => (await fixture()).assignedModule);
vi.mock('$lib/server/projects/getTasksToFollowUp', async () => (await fixture()).followUpsModule);
vi.mock('$lib/server/projects/getTasksNamingPerson', async () => (await fixture()).namingModule);
vi.mock('$lib/server/owed/tasksAtTheirMove', async () => (await fixture()).theirMoveModule);
vi.mock('$lib/server/owed/owingPerson', async () => (await fixture()).owingModule);
vi.mock('$lib/server/owed/peopleOnProjects', async () => (await fixture()).peopleModule);
vi.mock('$lib/server/accounts/getAccountsById', async () => (await fixture()).accountsModule);
vi.mock('$lib/server/conversations/getLatestMessageOnTasks', async () => (await fixture()).latestModule);
vi.mock('$lib/server/notifications/getUnreadOnTasks', () => ({ getUnreadOnTasks: async () => new Map() }));
vi.mock('$lib/server/goals/getTasklessGoalsRaisedBy', async () => (await fixture()).goalsModule);
vi.mock('$lib/server/projectDocuments/documentInputRequests', async () => (await fixture()).documentInputModule);
vi.mock('$lib/server/organisations/getOrganisation', async () => (await fixture()).organisationModule);
vi.mock('$lib/server/organisations/getProjectsUnderOrganisations', async () => (await fixture()).underModule);
vi.mock('$lib/server/organisations/getOrganisationsOfProjects', async () => (await fixture()).organisationsOfModule);
