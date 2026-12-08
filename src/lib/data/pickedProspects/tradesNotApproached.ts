/**
 * The trades YBT never picks, by their SIC codes, whatever their cash and staff. Care homes and hospitals need
 * consolidation through centralised systems rather than a harness of their own, and NHS general practice runs on the
 * NHS's systems (James, 8 Dec 2026). Dental and other private practices are still picked.
 */
export const tradesNotApproached = {
	hospitals: '86101',
	medicalNursingHomes: '86102',
	generalPractice: '86210',
	residentialNursingCare: '87100',
	residentialCareForLearningDisabilityAndMentalHealth: '87200',
	residentialCareForTheElderlyAndDisabled: '87300',
	otherResidentialCare: '87900'
} as const;

/**
 * The trades of a software house. A firm that builds software for a living would understand the work and do it
 * itself, so approaching it makes a competitor (James, 8 Dec 2026). Only a firm whose every code is one of these is
 * left out: one that also makes hardware or does engineering keeps its other trades and is still picked.
 */
export const softwareHouseTrades = {
	gamesSoftwareDevelopment: '62011',
	businessSoftwareDevelopment: '62012',
	gamesPublishing: '58210',
	otherSoftwarePublishing: '58290'
} as const;

/**
 * The in-person trades, whose product is a person serving a customer face to face: restaurants, cafés, pubs and bars,
 * gyms and sports centres, hair, beauty and spas. Their work is the human experience, not the back office YBT
 * harnesses (James, 8 Dec 2026, skipping a restaurant and a gym). A firm with any one of these codes is left out.
 */
export const inPersonTrades = {
	licensedRestaurants: '56101',
	unlicensedRestaurantsAndCafes: '56102',
	takeAwayFoodShops: '56103',
	licensedClubs: '56301',
	publicHousesAndBars: '56302',
	sportsFacilities: '93110',
	sportsClubs: '93120',
	fitnessFacilities: '93130',
	otherSportsActivities: '93199',
	amusementParks: '93210',
	otherAmusementAndRecreation: '93290',
	hairdressingAndBeauty: '96020',
	physicalWellBeing: '96040'
} as const;

const sicCodesNotApproached: ReadonlySet<string> = new Set([...Object.values(tradesNotApproached), ...Object.values(inPersonTrades)]);
const softwareHouseSicCodes: ReadonlySet<string> = new Set(Object.values(softwareHouseTrades));

export function isTradeNotApproached(sicCodes: string[]): boolean {
	const trimmedCodes = sicCodes.map((sicCode) => sicCode.trim());
	const isInAnExcludedTrade = trimmedCodes.some((sicCode) => sicCodesNotApproached.has(sicCode));
	return isInAnExcludedTrade || isSoftwareHouse(trimmedCodes);
}

function isSoftwareHouse(sicCodes: string[]): boolean {
	const isAnyCodeGiven = sicCodes.length > 0;
	return isAnyCodeGiven && sicCodes.every((sicCode) => softwareHouseSicCodes.has(sicCode));
}
