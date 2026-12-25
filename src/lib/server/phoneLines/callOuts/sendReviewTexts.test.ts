import { beforeEach, describe, expect, it, vi } from 'vitest';
import { callOutTablesAnswering } from './callOutTable.fixture';

const texted = vi.hoisted(() => vi.fn(async () => true));
vi.mock('./sendCallerText', () => ({ sendCallerText: texted, CallerTextKinds: { review: 'review' } }));
const { sendReviewTexts } = await import('./sendReviewTexts');

const daytime = new Date('2026-12-24T10:10:00Z');
const night = new Date('2026-12-24T03:00:00Z');

function finishedOnLineWith(reviewLink: string | null) {
	const line = { number: '+447700900141', review_link: reviewLink, organisation: { name: 'Harbour Lane Consulting' } };
	const row = { id: 'call-out', phone_line_id: 'line', agent_call_id: 'call-1', message: 'A leak.', caller_number: '+447700900999', accepted_by: 'John Reed', line };
	return callOutTablesAnswering({ phone_line_call_outs: [row] });
}

beforeEach(() => texted.mockClear());

describe('asking for a review', () => {
	it('asks only callers who agreed, have no complaint and were not asked, half a day to three days after finishing', async () => {
		const { service, asked } = finishedOnLineWith('https://g.page/r/made-up/review');
		expect(await sendReviewTexts(service, daytime)).toBe(1);
		expect(texted).toHaveBeenCalledWith(service, expect.objectContaining({ kind: 'review', to: '+447700900999', body: expect.stringContaining('John from Harbour Lane Consulting') }));
		expect(asked[0].steps.slice(1)).toEqual([
			['eq', ['has_agreed_to_review', true]],
			['eq', ['has_complaint', false]],
			['is', ['review_texted_at', null]],
			['gte', ['finished_at', '2026-12-21T10:10:00.000Z']],
			['lte', ['finished_at', '2026-12-23T22:10:00.000Z']]
		]);
	});

	it.each([
		['at night', night, 'https://g.page/r/made-up/review'],
		['on a line that holds no review link', daytime, null]
	])('asks nobody %s', async (_, now, reviewLink) => {
		const { service } = finishedOnLineWith(reviewLink);
		expect(await sendReviewTexts(service, now)).toBe(0);
		expect(texted).not.toHaveBeenCalled();
	});
});
