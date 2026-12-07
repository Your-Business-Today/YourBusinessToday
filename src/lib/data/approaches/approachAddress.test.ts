import { describe, expect, it } from 'vitest';
import { readApproachAddress } from './approachAddress';

describe('an address typed for an approach', () => {
	it('is kept trimmed and in lower case', () => {
		expect(readApproachAddress('  Alex.Smith@Sheengate.co.uk ')).toEqual({ address: 'alex.smith@sheengate.co.uk', refusal: null });
	});

	it('is refused when it is not an email address, or too long for its column', () => {
		expect(readApproachAddress('alex at sheengate').refusal).toContain('must be an email address');
		expect(readApproachAddress(`${'a'.repeat(250)}@x.co.uk`).refusal).toContain('at most 254');
	});
});
