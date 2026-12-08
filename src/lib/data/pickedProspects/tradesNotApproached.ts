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

const sicCodesNotApproached: ReadonlySet<string> = new Set(Object.values(tradesNotApproached));

export function isInATradeNotApproached(sicCodes: string[]): boolean {
	return sicCodes.some((sicCode) => sicCodesNotApproached.has(sicCode.trim()));
}
