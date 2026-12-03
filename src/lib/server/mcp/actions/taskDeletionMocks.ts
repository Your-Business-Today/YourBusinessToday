import { vi } from 'vitest';

vi.mock('$lib/server/projects/getProject', async () => (await import('./taskDeletionWorld.fixture')).projectsDouble);
vi.mock(
	'$lib/server/accounts/getAccountsById',
	async () => (await import('./taskDeletionWorld.fixture')).accountsDouble
);
vi.mock(
	'$lib/server/projects/taskDeletionReading',
	async () => (await import('./taskDeletionWorld.fixture')).readingDouble
);
vi.mock(
	'$lib/server/projects/taskDeletionSurroundings',
	async () => (await import('./taskDeletionWorld.fixture')).surroundingsDouble
);
