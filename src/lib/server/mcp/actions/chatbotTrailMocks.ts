import { vi } from 'vitest';

vi.mock('$lib/server/businessBrain/recordChatbotQuestion', async () => {
	const { chatbotTrail, trailWriters } = await import('./businessBrainChatbotTrailFixtures');
	return trailWriters(chatbotTrail);
});
vi.mock('$lib/server/businessBrain/recordChatbotReading', async () => {
	const { chatbotTrail } = await import('./businessBrainChatbotTrailFixtures');
	return {
		recordChatbotReading: async (_supabase: unknown, _place: unknown, made: Record<string, unknown>) => {
			chatbotTrail.readings.push(made);
		}
	};
});
