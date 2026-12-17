import { beforeEach, describe, expect, it, vi } from 'vitest';
import { figureFormats } from '$lib/data/savings/savingsFormat';
import { noSavingsYet, portalSavingsActions } from './portalSavingsActions';
import { notAClientContact } from '../clientContactAccess';
import { savingsScreenOf, type SavingsScreen } from '$lib/data/savings/savingsScreen';
import type { McpCaller } from '../resolveMcpCaller';

const acmeId = '11111111-1111-4111-8111-111111111111';
const contact = { accountId: 'contact-1', supabase: {} } as unknown as McpCaller;
const standing = `For Acme Ltd (clientId ${acmeId}).`;
const meetingScreen = savingsScreenOf({ adminHours: '21-40', timeBackAreas: ['Enquiries', 'Quotes', 'Invoicing', 'Chasing payment', 'Booking and scheduling'] });

const { portal, savings } = vi.hoisted(() => ({
	portal: { visitor: null as Record<string, unknown> | null },
	savings: { screen: null as SavingsScreen | null }
}));

vi.mock('$lib/server/portal/getPortalVisitor', () => ({ getPortalVisitor: async () => portal.visitor }));
vi.mock('$lib/server/portal/leadView/readSavingsOfClient', () => ({ readSavingsOfClient: async () => savings.screen }));

const [readMySavings] = portalSavingsActions;

describe("a client contact's savings through the connector", () => {
	beforeEach(() => {
		portal.visitor = { clientId: acmeId, organisationName: 'Acme Ltd', organisations: [{ clientId: acmeId, name: 'Acme Ltd' }] };
		savings.screen = meetingScreen;
	});

	it('gives each figure as the meeting screen writes it', async () => {
		const answer = await readMySavings.run(contact, {});
		expect(answer).toContain(standing);
		const { net, hoursBackAYear, subscriptionsReplaced } = meetingScreen;
		expect(answer).toContain(`- Net a year, after the fee: ${figureFormats.pounds(net.amount)}`);
		expect(answer).toContain(`- Hours given back a year: ${figureFormats.hours(hoursBackAYear.amount)}`);
		expect(answer).toContain(`- Subscriptions replaced, a year: ${figureFormats.pounds(subscriptionsReplaced.amount)}`);
	});

	it('lists every task with how it is automated, and marks what rests on an assumption', async () => {
		const answer = await readMySavings.run(contact, {});
		expect(answer).toMatch(/Done by the system\. Today 6 hours \* a week, given back/);
		expect(answer).toContain('- The work itself, out on jobs or with customers: Still done by a person.');
		expect(answer).toContain(' *');
	});

	it('says plainly when the business has not answered yet, and lets in nobody who is not a contact', async () => {
		savings.screen = null;
		expect(await readMySavings.run(contact, {})).toBe(`${standing} ${noSavingsYet}`);
		portal.visitor = null;
		expect(await readMySavings.run(contact, {})).toBe(notAClientContact);
	});
});
