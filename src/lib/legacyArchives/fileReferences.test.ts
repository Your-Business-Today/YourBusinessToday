import { describe, expect, it } from 'vitest';
import { fileNamedBy, fileReferencesIn } from './fileReferences';

const survey = { id: 'survey', container: 'documents', filePath: 'jobs/1947/survey.pdf' };
const site = { id: 'site', container: 'chat-images', filePath: 'site.png' };
const files = [survey, site];

describe('the stored file a field names', () => {
	it('finds a file named by its path, by its container and path, or by the address it was served at', () => {
		expect(fileNamedBy('jobs/1947/survey.pdf', files)).toBe(survey);
		expect(fileNamedBy('documents/jobs/1947/survey.pdf', files)).toBe(survey);
		expect(fileNamedBy('https://jewelbb.blob.core.windows.net/documents/jobs/1947/survey.pdf?sv=2024', files)).toBe(survey);
		expect(fileNamedBy('site.png', files)).toBe(site);
	});

	it('names no file for a value that is not a file’s path', () => {
		expect(fileNamedBy('Kitchen refit', files)).toBeNull();
		expect(fileNamedBy('12.50', files)).toBeNull();
		expect(fileReferencesIn('')).toEqual([]);
	});

	it('does not take a file of another container for the one named', () => {
		expect(fileNamedBy('documents/site.png', files)).toBeNull();
	});
});
