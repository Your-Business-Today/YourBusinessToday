import '$lib/server/testing/supabaseEnvironmentMocks';
import { describe, expect, it } from 'vitest';
import { actionsFor } from './actionRegistry';
import { recordIdRefusal } from './recordIdRefusal';
import type { AccountStanding } from './resolveAccountStanding';

const anAdministrator = { isAdmin: true, isStaff: true } as AccountStanding;
const everyAction = actionsFor(anAdministrator, null);

function schemaOf(actionName: string): Record<string, unknown> {
	const action = everyAction.find((candidate) => candidate.name === actionName);
	if (action === undefined) throw new Error(`No action named ${actionName}`);
	return action.inputSchema;
}

describe('an id from another system passes the gate as the other system gave it', () => {
	it('takes the Companies House officer id search_officers gives', () => {
		const input = { officerId: 'Xk3lQmVq8rT2bN1cY9pZ0aBcDeF', name: 'Sam Rivers' };
		expect(recordIdRefusal('add_officer_as_person', schemaOf('add_officer_as_person'), input)).toBeNull();
	});

	it('takes the Stripe event id read_stripe_payments_to_check gives', () => {
		const input = { stripeEventId: 'evt_1QxYzAbCdEfGhIjK' };
		expect(recordIdRefusal('mark_stripe_payment_dealt_with', schemaOf('mark_stripe_payment_dealt_with'), input)).toBeNull();
	});
});
