import { vi } from 'vitest';

vi.mock('$lib/server/todos/getTodos', async () => (await import('./companyScope.fixture')).todosModule);
