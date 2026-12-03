import { describe, expect, it } from 'vitest';
import { captureLimits, captureRefusals, isCaptureFileType, validateCaptureFiling } from './captureRules';

const samId = '11111111-1111-4111-8111-111111111111';
const aFiling = { personId: samId, pageKind: 'linkedin_profile', whatItShows: 'Profile: current role and career to 2015' };

describe('filing a screenshot as a capture', () => {
	it('takes a screenshot about a person, with no lead and no address', () => {
		expect(validateCaptureFiling(aFiling)).toEqual({
			personId: samId,
			clientId: null,
			pageKind: 'linkedin_profile',
			pageAddress: null,
			whatItShows: 'Profile: current role and career to 2015'
		});
	});

	it('keeps a LinkedIn address as where the screenshot was taken', () => {
		const filing = validateCaptureFiling({ ...aFiling, pageAddress: 'https://www.linkedin.com/in/sam-rivers' });
		expect(filing).toMatchObject({ pageAddress: 'https://www.linkedin.com/in/sam-rivers' });
	});

	it('refuses a screenshot about nobody, or about an id that is not one', () => {
		expect(validateCaptureFiling({ ...aFiling, personId: '' })).toBe(captureRefusals.whoItIsAbout);
		expect(validateCaptureFiling({ ...aFiling, personId: 'sam' })).toBe(captureRefusals.whoItIsAbout);
	});

	it('refuses each field that does not fit its column, naming it', () => {
		expect(validateCaptureFiling({ ...aFiling, pageKind: 'facebook' })).toBe(captureRefusals.pageKind);
		expect(validateCaptureFiling({ ...aFiling, pageAddress: 'linkedin.com/in/sam' })).toBe(captureRefusals.pageAddress);
		const tooLong = 'x'.repeat(captureLimits.longestWhatItShows + 1);
		expect(validateCaptureFiling({ ...aFiling, whatItShows: tooLong })).toBe(captureRefusals.whatItShows);
		expect(validateCaptureFiling({ ...aFiling, whatItShows: ' ' })).toBe(captureRefusals.whatItShows);
	});

	it('takes screenshots and saved pages, nothing else', () => {
		expect(isCaptureFileType('image/PNG')).toBe(true);
		expect(isCaptureFileType('application/pdf')).toBe(true);
		expect(isCaptureFileType('text/csv')).toBe(false);
	});
});
