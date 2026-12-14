import { describe, expect, it } from 'vitest';
import { answerErrorReport, DoorStatus, doorRefusals } from './errorReportDoor';
import { findProjectErrors } from './keptProjectErrors';
import { makeProjectErrorKey } from './projectErrorKeys';
import { ErrorLogStandIn } from './testing/errorLogStandIn.fixture';

const projectId = '77777777-7777-4777-8777-777777777777';
const otherProjectId = '77777777-7777-4777-8777-000000000009';
const report = { whatFailed: 'Timeout reading the valuation', whereFailed: '/jobs/{id}/valuation', release: '2026.12.13.2', signedInRole: 'Surveyor' };
const receivedAt = new Date('2026-12-13T16:30:00Z');

async function projectWithKey() {
	const database = new ErrorLogStandIn();
	const key = await makeProjectErrorKey(database.client, projectId, 'owner');
	const send = (body: unknown, authorisation = `Bearer ${key}`, onProject = projectId) =>
		answerErrorReport(database.client, onProject, authorisation, JSON.stringify(body), receivedAt);
	return { database, key, send };
}

describe('the door a project reports its errors through', () => {
	it('shows a report on the project, and the same error again as one line with a count, first seen and last seen', async () => {
		const { database, send } = await projectWithKey();
		const first = await send({ ...report, occurredAt: '2026-12-13T10:00:00Z' });
		const again = await send({ ...report, occurredAt: '2026-12-13T16:00:00Z' });
		expect(first.status).toBe(DoorStatus.recorded);
		expect(again.body).toEqual(first.body);
		const [line] = await findProjectErrors(database.client, projectId);
		expect(line).toMatchObject({ occurrenceCount: 2, firstSeenAt: '2026-12-13T10:00:00.000Z', lastSeenAt: '2026-12-13T16:00:00.000Z', status: 'open' });
	});

	it('keeps only the hash of the key it makes', async () => {
		const { database, key } = await projectWithKey();
		expect(database.keys[0].key_hash).toMatch(/^[0-9a-f]{64}$/);
		expect(database.keys[0].key_hash).not.toBe(key);
	});

	it('refuses a report with no key, a wrong key, or another project’s key, and keeps nothing', async () => {
		const { database, key, send } = await projectWithKey();
		for (const answer of [await send(report, ''), await send(report, 'Bearer not-the-key'), await send(report, `Bearer ${key}`, otherProjectId)]) {
			expect(answer).toEqual({ status: DoorStatus.wrongKey, body: { refusal: doorRefusals.wrongKey } });
		}
		expect(database.errors).toHaveLength(0);
	});

	it('refuses by name a value its column cannot hold, and what is not a report at all', async () => {
		const { database, send } = await projectWithKey();
		expect(await send({ ...report, whereFailed: 'w'.repeat(501) })).toEqual({ status: DoorStatus.refused, body: { refusal: 'whereFailed is between 1 and 500 characters.' } });
		expect(await send(['not', 'an', 'object'])).toEqual({ status: DoorStatus.refused, body: { refusal: doorRefusals.notAnObject } });
		expect(await send({ ...report, whatFailed: 'x'.repeat(9000) })).toMatchObject({ status: DoorStatus.tooLarge });
		expect(database.errors).toHaveLength(0);
	});
});
