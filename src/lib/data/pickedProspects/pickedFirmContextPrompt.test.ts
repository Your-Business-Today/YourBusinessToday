import { describe, expect, it } from 'vitest';
import { pickedFirmContextPrompt } from './pickedFirmContextPrompt';

describe('the prompt that adds context to a picked firm', () => {
	const prompt = pickedFirmContextPrompt({
		firmName: 'Q-Style Limited',
		companyNumber: '03883345',
		directors: [
			{ officerId: 'officer-1', name: 'Sam Rivers', held: { personId: 'person-1', headline: null, connectionCount: 0 } },
			{ officerId: 'officer-2', name: 'Lee Shore', held: null }
		]
	});

	it('names the firm and each director, held or not', () => {
		expect(prompt).toContain('Q-Style Limited (company number 03883345)');
		expect(prompt).toContain('- Sam Rivers (person person-1)');
		expect(prompt).toContain('- Lee Shore (officer id officer-2, not on the People register yet)');
	});

	it('names the connector actions that keep the screenshots and read the network', () => {
		for (const action of ['record_capture', 'save_profile_facts', 'record_connections', 'read_network', 'add_officer_as_person']) {
			expect(prompt).toContain(action);
		}
	});
});
