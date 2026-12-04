import { describe, expect, it } from 'vitest';
import { googleSearchesOf, searchedFirmName, spokenOfficerName } from './googleSearches';
import type { PickedFirmDirector } from '../pickedProspects/pickedFirmDirector';

const director = { officerId: 'officer-1', name: 'SMITH, John Peter', role: 'director', appointedOn: null, held: null } as PickedFirmDirector;

describe('the Google searches on a firm’s card', () => {
	it('searches the firm by the name people use, without its legal ending', () => {
		expect(searchedFirmName('ACTIVE CONNECT LTD')).toBe('Active Connect');
		expect(searchedFirmName('FOURLEY (UK) LTD')).toBe('Fourley');
		expect(searchedFirmName("O'NEILL & SONS LIMITED")).toBe("O'Neill & Sons");
	});

	it('turns a filed director’s name the way round people say it', () => {
		expect(spokenOfficerName('SMITH, John Peter')).toBe('John Peter Smith');
		expect(spokenOfficerName('JANE DOE')).toBe('Jane Doe');
	});

	it('offers the firm, its number, news, jobs, X, LinkedIn and each director with the firm', () => {
		const searches = googleSearchesOf({ name: 'ACTIVE CONNECT LTD', companyNumber: '04512966', people: [director] });
		expect(searches.map((search) => search.label)).toEqual(['The firm', 'With its company number', 'In the news', 'Jobs it is hiring for', 'On X', 'On LinkedIn', 'John Peter Smith']);
		expect(searches[0].href).toBe('https://www.google.com/search?q=%22Active%20Connect%22');
		expect(decodeURIComponent(searches[6].href)).toContain('"John Peter Smith" "Active Connect"');
	});
});
