/**
 * The bank holidays in England, as GOV.UK lists them, for the years it has published. A Business Day in the Master
 * Services Agreement is a day other than a Saturday, Sunday or public holiday in England, so a date counted in
 * Business Days past the last year here cannot be worked out until the next year's days are added.
 */
export const englandBankHolidays: readonly string[] = [
	'2026-01-01',
	'2026-04-03',
	'2026-04-06',
	'2026-05-04',
	'2026-05-25',
	'2026-08-31',
	'2026-12-25',
	'2026-12-28',
	'2027-01-01',
	'2027-03-26',
	'2027-03-29',
	'2027-05-03',
	'2027-05-31',
	'2027-08-30',
	'2027-12-27',
	'2027-12-28',
	'2028-01-03',
	'2028-04-14',
	'2028-04-17',
	'2028-05-01',
	'2028-05-29',
	'2028-08-28',
	'2028-12-25',
	'2028-12-26'
];

/** The last year whose bank holidays are listed above. */
export const lastYearWithKnownBankHolidays = 2028;
