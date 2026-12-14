import { describe, expect, it } from 'vitest';
import { projectTypeLine, projectTypePhrase } from './projectTypeWords';
import { projectTypeFacts } from './projectTypeFacts';
import { canBecomeReference } from './projectTypeReference';
import type { ProjectType } from './projectType';

const customerPortal: ProjectType = {
	key: 'customer_portal',
	name: 'Customer portal',
	referenceProjectId: 'pfp',
	referenceProjectName: 'Jewel PFP Portal'
};
const types = [customerPortal];
const pfpPortal = { id: 'pfp', projectType: 'customer_portal' };
const propertyServePortal = { id: 'property-serve', projectType: 'customer_portal' };
const website = { id: 'website', projectType: null };

describe('a project type, in words', () => {
	it('names the reference on a product of the type, and says so on the reference itself', () => {
		expect(projectTypeLine(propertyServePortal, types)).toBe('Type: Customer portal, reference Jewel PFP Portal.');
		expect(projectTypeLine(pfpPortal, types)).toBe('Type: Customer portal, and this project is its reference.');
		expect(projectTypeLine(website, types)).toBe('Type: none.');
	});

	it('says while no reference is chosen', () => {
		const unreferenced = [{ ...customerPortal, referenceProjectId: null, referenceProjectName: '' }];
		expect(projectTypeLine(propertyServePortal, unreferenced)).toBe('Type: Customer portal, no reference project chosen yet.');
	});

	it('adds the type to a project in a list, and nothing for a project with none', () => {
		expect(projectTypePhrase(propertyServePortal, types)).toBe(', a customer portal');
		expect(projectTypePhrase(website, types)).toBe('');
	});
});

describe('a project type on the project page', () => {
	it('links a product to its reference, and marks the reference', () => {
		expect(projectTypeFacts(propertyServePortal, types)).toEqual([
			{ label: 'Customer portal', detail: 'Its reference is Jewel PFP Portal.', href: '/projects/pfp' }
		]);
		expect(projectTypeFacts(pfpPortal, types)[0].label).toBe('Customer portal, the reference');
		expect(projectTypeFacts(website, types)).toEqual([]);
	});

	it('offers staff the reference only on a typed project that is not the reference already', () => {
		const staff = { projectTypes: types, canChooseTypeReference: true };
		expect(canBecomeReference(propertyServePortal, staff)).toBe(true);
		expect(canBecomeReference(pfpPortal, staff)).toBe(false);
		expect(canBecomeReference(website, staff)).toBe(false);
		expect(canBecomeReference(propertyServePortal, { ...staff, canChooseTypeReference: false })).toBe(false);
	});
});
