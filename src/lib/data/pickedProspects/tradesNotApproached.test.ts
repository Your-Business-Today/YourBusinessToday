import { describe, expect, it } from 'vitest';
import { buildsSystemsTrades, isTradeNotApproached, personIsTheProductTrades, rulesRunItTrades } from './tradesNotApproached';

const lettingAgent = '68100';
const securitySystems = '80200';
const hotel = '55100';
const eventCatering = '56210';

describe('the trades YBT never picks', () => {
	it('take in a firm whose product is a person: care, health, restaurants, gyms, salons, schools and nurseries', () => {
		expect(isTradeNotApproached([personIsTheProductTrades.residentialCareForTheElderlyAndDisabled])).toBe(true);
		expect(isTradeNotApproached([personIsTheProductTrades.dentalPractice])).toBe(true);
		expect(isTradeNotApproached([personIsTheProductTrades.licensedRestaurants])).toBe(true);
		expect(isTradeNotApproached([personIsTheProductTrades.fitnessFacilities])).toBe(true);
		expect(isTradeNotApproached([personIsTheProductTrades.hairdressingAndBeauty])).toBe(true);
		expect(isTradeNotApproached([personIsTheProductTrades.childDayCare])).toBe(true);
		expect(isTradeNotApproached([personIsTheProductTrades.primaryEducation])).toBe(true);
	});

	it('take in a firm that builds systems, even beside another trade', () => {
		expect(isTradeNotApproached([buildsSystemsTrades.businessSoftwareDevelopment])).toBe(true);
		expect(isTradeNotApproached([securitySystems, buildsSystemsTrades.businessSoftwareDevelopment])).toBe(true);
		expect(isTradeNotApproached([buildsSystemsTrades.otherInformationTechnologyServices])).toBe(true);
	});

	it('take in a firm that rules run: public bodies, trade bodies and charities', () => {
		expect(isTradeNotApproached([rulesRunItTrades.businessAndEmployersOrganisations])).toBe(true);
		expect(isTradeNotApproached([rulesRunItTrades.otherSocialWorkWithoutAccommodation])).toBe(true);
	});

	it('take in a firm when any one of its codes is such a trade', () => {
		expect(isTradeNotApproached([lettingAgent, personIsTheProductTrades.otherResidentialCare])).toBe(true);
	});

	it('leave other trades, hotels and event caterers to be picked', () => {
		expect(isTradeNotApproached([lettingAgent])).toBe(false);
		expect(isTradeNotApproached([securitySystems])).toBe(false);
		expect(isTradeNotApproached([hotel])).toBe(false);
		expect(isTradeNotApproached([eventCatering])).toBe(false);
		expect(isTradeNotApproached([])).toBe(false);
	});
});
