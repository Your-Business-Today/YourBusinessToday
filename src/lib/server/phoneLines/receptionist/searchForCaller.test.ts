import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const receptionist = { lineId: 'line', organisationId: 'company', chatbotId: 'chatbot', agentId: 'agent', isAnswering: true };
const chatbot = { chatbotId: 'chatbot', name: 'Front desk', purpose: '', madeAt: '', parts: ['services'], people: [] };
const world = vi.hoisted(() => ({ receptionist: vi.fn(), chatbots: vi.fn(), search: vi.fn(), page: vi.fn() }));

vi.mock('./receptionistRecord', () => ({ findReceptionistOnLine: world.receptionist }));
vi.mock('./receptionistChatbots', () => ({ readChatbotsOfCompany: world.chatbots }));
vi.mock('$lib/server/businessBrain/searchBusinessBrain', () => ({ searchBusinessBrainParts: world.search }));
vi.mock('$lib/server/businessBrain/readBusinessBrainPageWhole', () => ({ readBusinessBrainPageWhole: world.page }));

const { searchForCaller } = await import('./searchForCaller');
const service = {} as SupabaseClient;

beforeEach(() => {
	vi.clearAllMocks();
	world.receptionist.mockResolvedValue(receptionist);
	world.chatbots.mockResolvedValue([chatbot]);
	world.search.mockResolvedValue(['one', 'two', 'three', 'four'].map((pageId) => ({ pageId })));
	world.page.mockImplementation(async (_service, _organisationId, pageId) => ({
		title: pageId, summary: 'Hours', body: 'Open at nine.', source: { origin: 'a private email' }, facts: { cost: 1 }
	}));
});

describe("looking a caller's question up", () => {
	it("searches only the parts the line's chatbot may read and gives the best three pages, never where they came from", async () => {
		const pages = await searchForCaller(service, 'line', 'opening hours');
		expect(world.search).toHaveBeenCalledWith(service, 'company', 'opening hours', ['services']);
		expect(pages.map((page) => page.title)).toEqual(['one', 'two', 'three']);
		expect(pages[0]).toEqual({ title: 'one', summary: 'Hours', body: 'Open at nine.' });
	});

	it.each([
		['the line has no receptionist', () => world.receptionist.mockResolvedValue(null)],
		['the receptionist is stopped', () => world.receptionist.mockResolvedValue({ ...receptionist, isAnswering: false })],
		['the chatbot is gone or the brain is switched off', () => world.chatbots.mockResolvedValue([])],
		['the chatbot may read nothing', () => world.chatbots.mockResolvedValue([{ ...chatbot, parts: [] }])]
	])('gives nothing when %s', async (_, arrange) => {
		arrange();
		expect(await searchForCaller(service, 'line', 'opening hours')).toEqual([]);
		expect(world.search).not.toHaveBeenCalled();
	});
});
