import { defaultLeastCash } from '../cashScreenRules';

/**
 * What makes a firm worth approaching, in any trade: money in the bank and a team big enough to have work worth
 * automating, small enough that the owner decides. The band is the proposal's judgement of 1 Dec 2026, to be
 * corrected by the first meetings.
 */
export const prospectPicking = { leastCash: defaultLeastCash, fewestEmployees: 10, mostEmployees: 75 } as const;

/** The column limits of picked_prospects (0300), stated once for the door and the migration to agree on. */
export const pickedProspectLimits = { email: 254, emailSourceUrl: 2000 } as const;

/** Companies House writes an active company's status as Active; anything longer is on its way out. */
export const activeCompanyStatus = 'active';

/**
 * A limited company's number is eight digits in England and Wales, or SC or NI and six digits. LLPs (OC, SO, NC),
 * limited partnerships (LP, SL, NL) and the rest carry other letters and are not approached.
 */
const limitedCompanyNumber = /^(\d{8}|SC\d{6}|NI\d{6})$/;

export function isLimitedCompanyNumber(companyNumber: string): boolean {
	return limitedCompanyNumber.test(companyNumber);
}

export function isActiveStatus(companyStatus: string): boolean {
	return companyStatus.trim().toLowerCase() === activeCompanyStatus;
}

export function isInEmployeeBand(averageEmployees: number): boolean {
	return averageEmployees >= prospectPicking.fewestEmployees && averageEmployees <= prospectPicking.mostEmployees;
}
