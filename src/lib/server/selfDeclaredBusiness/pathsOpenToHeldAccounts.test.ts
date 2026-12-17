import { describe, expect, it } from 'vitest';
import { heldAccountHomeOf, isOpenToHeldAccount } from './pathsOpenToHeldAccounts';

const ownBusiness = '6f1c2d3e-0000-4000-8000-000000000001';
const anotherBusiness = '6f1c2d3e-0000-4000-8000-000000000002';

describe('the pages an account held to the business it opened may reach', () => {
	it("are its own business's brain, domain and workflow map, the public site, its account and the connector's sign-in", () => {
		for (const path of [
			heldAccountHomeOf(ownBusiness),
			`/organisations/${ownBusiness}/business-brain/pages/x`,
			`/organisations/${ownBusiness}/domain`,
			`/organisations/${ownBusiness}/workflow-map`,
			'/connect',
			'/account',
			'/terms/accept',
			'/oauth/authorize'
		]) {
			expect(isOpenToHeldAccount(path, ownBusiness)).toBe(true);
		}
	});

	it("are never another business's pages, its own business's other pages, or the boards", () => {
		for (const path of [
			`/organisations/${anotherBusiness}/business-brain`,
			`/organisations/${ownBusiness}`,
			`/organisations/${ownBusiness}/books`,
			'/projects',
			'/clients',
			'/admin'
		]) {
			expect(isOpenToHeldAccount(path, ownBusiness)).toBe(false);
		}
	});
});
