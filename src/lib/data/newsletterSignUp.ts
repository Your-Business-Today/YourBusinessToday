export const newsletterName = 'YBT Weekly';

export const newsletterPath = '/newsletter';

export const newsletterSignUpAction = `${newsletterPath}?/signUp`;

export const newsletterSignUpLabel = `Get ${newsletterName}`;

export const newsletterPromise =
	'One email a week: the AI news that matters to a small business, in plain English, and a prompt you can use on Monday. Free, and one click to leave.';

/** The longest email address the sign-up takes: the form shows it and the server refuses anything longer. */
export const newsletterEmailLimit = 254;

export const newsletterHoneypotField = 'nickname';

/** The words a sign-up agrees to, kept on its row as the record of its consent. */
export const newsletterConsentWording = `${newsletterName}: ${newsletterPromise}`;

export const newsletterUnsubscribePath = `${newsletterPath}/unsubscribe`;
