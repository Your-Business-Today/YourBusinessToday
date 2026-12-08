/**
 * YBT picks a firm only where information moves through its back office and its owner decides how it runs (James,
 * 8 Dec 2026). These are the trades that break that by their SIC codes; a firm with any one of them is never picked.
 * The fourth rule, that little information moves through it, has no code and is judged when the firm is researched.
 */

/** A person is the product: care, health, food and drink, sport and leisure, hair and beauty, and children's education. */
export const personIsTheProductTrades = {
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
	physicalWellBeing: '96040',
	hospitals: '86101',
	medicalNursingHomes: '86102',
	generalPractice: '86210',
	specialistMedicalPractice: '86220',
	dentalPractice: '86230',
	otherHumanHealth: '86900',
	veterinaryPractice: '75000',
	residentialNursingCare: '87100',
	residentialCareForLearningDisabilityAndMentalHealth: '87200',
	residentialCareForTheElderlyAndDisabled: '87300',
	otherResidentialCare: '87900',
	domiciliaryCare: '88100',
	childDayCare: '88910',
	preSchoolEducation: '85100',
	primaryEducation: '85200',
	generalSecondaryEducation: '85310',
	technicalAndVocationalSecondaryEducation: '85320'
} as const;

/** It builds systems: a firm that makes software or systems would do the work itself and becomes a competitor. */
export const buildsSystemsTrades = {
	gamesSoftwareDevelopment: '62011',
	businessSoftwareDevelopment: '62012',
	informationTechnologyConsultancy: '62020',
	otherInformationTechnologyServices: '62090',
	gamesPublishing: '58210',
	otherSoftwarePublishing: '58290',
	dataProcessingAndHosting: '63110'
} as const;

/** Rules run it, not its owner: public bodies, trade and professional bodies, charities and membership organisations. */
export const rulesRunItTrades = {
	generalPublicAdministration: '84110',
	regulationOfPublicServices: '84120',
	regulationOfBusiness: '84130',
	publicOrderAndSafety: '84240',
	compulsorySocialSecurity: '84300',
	businessAndEmployersOrganisations: '94110',
	professionalOrganisations: '94120',
	otherMembershipOrganisations: '94990',
	otherSocialWorkWithoutAccommodation: '88990'
} as const;

const sicCodesNotApproached: ReadonlySet<string> = new Set([
	...Object.values(personIsTheProductTrades),
	...Object.values(buildsSystemsTrades),
	...Object.values(rulesRunItTrades)
]);

export function isTradeNotApproached(sicCodes: string[]): boolean {
	return sicCodes.some((sicCode) => sicCodesNotApproached.has(sicCode.trim()));
}
