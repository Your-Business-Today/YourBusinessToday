import { describe, expect, it } from 'vitest';
import { placeKey, placeKinds } from './networkPlaces';
import { showRoute } from './routeDisplay';

const sam = placeKey(placeKinds.person, 'sam');
const acme = placeKey(placeKinds.organisation, 'acme');
const lee = placeKey(placeKinds.person, 'lee');

describe('a route laid out for the page', () => {
	it('names each place and links people to their pages', () => {
		const route = {
			start: sam,
			steps: [
				{ link: { from: sam, to: acme, phrase: 'worked at', captureId: 'capture-1' }, reached: acme },
				{ link: { from: acme, to: lee, phrase: 'sits on', captureId: null }, reached: lee }
			],
			names: new Map([[sam, 'Sam Rivers'], [acme, 'Acme Ltd']])
		};
		const shown = showRoute(route);
		expect(shown.isOneOfOurs).toBe(false);
		expect(shown.start).toEqual({ name: 'Sam Rivers', page: '/people/sam' });
		expect(shown.steps[0]).toEqual({ phrase: 'worked at', reached: { name: 'Acme Ltd', page: null }, isFromRegister: false });
		expect(shown.steps[1]).toEqual({ phrase: 'sits on', reached: { name: 'someone unnamed', page: '/people/lee' }, isFromRegister: true });
	});
});
