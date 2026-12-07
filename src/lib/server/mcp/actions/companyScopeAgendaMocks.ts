import { vi } from 'vitest';

const { emptyBoard } = vi.hoisted(() => ({
	emptyBoard: () => ({ projectNamesById: new Map(), goalsById: new Map(), tasksById: new Map() })
}));
vi.mock('$lib/server/agent/conversationRecord', () => ({
	getConversationRecord: async () => ({ lastSpokeAt: null, lastItemKey: null, snoozedKeys: new Set() })
}));
vi.mock('$lib/server/agent/activeProjects', () => ({ getActiveProjectIds: async () => ['ledger-workshop', 'harbour-shop'] }));
vi.mock('$lib/server/agent/agendaBoard', () => ({ loadAgendaBoard: async () => emptyBoard(), boardOnProjects: emptyBoard }));
vi.mock('$lib/server/agent/waitingWork', () => ({ withoutWaitingWork: async (_: unknown, items: unknown[]) => items }));
