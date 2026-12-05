import { describe, expect, it } from 'vitest';
import { companyConnectorLine } from './companyConnectorLine';
import { publicConnectorAddress } from '$lib/onboarding/onboarding';

const tidewater = { id: '1c4f8a20-0000-4000-8000-000000000031', name: 'Tidewater Sailmakers' };

describe('the connector address read_organisation gives', () => {
	it('is the public connector address fixed to the organisation, with where to add it', () => {
		const line = companyConnectorLine(tidewater);
		expect(line).toContain(`${publicConnectorAddress}/organisations/${tidewater.id}`);
		expect(line).toContain('in the Claude Project kept for Tidewater Sailmakers');
	});
});
