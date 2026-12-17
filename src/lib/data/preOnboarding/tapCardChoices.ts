/** The answer every card offers, so nobody is pushed to guess. */
export const notSure = 'Not sure';

/** The answer that opens a typed box beside a card, for what its list does not hold. */
export const otherTypeIt = 'Other (type it)';

export const reasonsForContact = [
	'Too much admin',
	'Chasing money',
	'Quoting takes too long',
	'Jobs or enquiries slip through',
	'Compliance and paperwork',
	'Growing faster than we can keep up',
	'I want my evenings and weekends back',
	otherTypeIt
] as const;

export const areaScores = ['1 Running smoothly', '2', '3', '4', '5 Keeps me up at night'] as const;

export const trades = [
	'Building and refurbishment',
	'Property maintenance and repairs',
	'Fire safety and compliance',
	'Mechanical, electrical, plumbing',
	'Cleaning and facilities',
	'Property management',
	'Professional services',
	otherTypeIt
] as const;

export const companyCounts = ['One', 'Two', 'Three or more'] as const;
export const officePeopleBands = ['Just me', '2-3', '4-10', '11-25', '26+'] as const;
export const fieldPeopleBands = ['None', '1-5', '6-15', '16-50', '51+'] as const;
export const jobsPerMonthBands = ['Under 10', '10-30', '31-100', '101-300', '300+'] as const;
export const jobValueBands = ['Under £500', '£500-£2,000', '£2,000-£10,000', '£10,000-£50,000', '£50,000+'] as const;
export const adminHoursBands = ['Under 5', '5-10', '11-20', '21-40', '40+'] as const;
export const adminRoles = ['Me (the owner)', 'Office manager', 'Admin or receptionist', 'Accounts or bookkeeper', 'Shared between a few', 'Outsourced'] as const;

export const systemsInUse = [
	'Accounts (Xero, QuickBooks, Sage)',
	'Email (Outlook, Gmail)',
	'Files (SharePoint, Google Drive, Dropbox)',
	'Job or CRM software',
	'Bespoke or built for you',
	"Your customers' systems you have to log into (e.g. Fixflo, Dwellant)",
	'Spreadsheets',
	'Paper',
	'Something else'
] as const;

export const daysToInvoiceBands = ['Same day', '1-7 days', '8-30 days', 'Over 30 days', 'It varies'] as const;

/** The area of question 11 for anything its list does not name, which no office task stands for. */
export const otherArea = 'Other';

export const timeBackAreas = [
	'Enquiries',
	'Quotes',
	'Booking and scheduling',
	'Job sheets and reports',
	'Invoicing',
	'Chasing payment',
	'Certificates and compliance',
	'Staff and timesheets',
	otherArea
] as const;

export const deciders = ['Me', 'Me and a partner', 'A board or directors', 'Someone else (type it)'] as const;
export const decisionTimings = ['No rush', 'Within a month', 'Within 3 months', 'A set date (type it)'] as const;
