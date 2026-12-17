/** The words of an organisation's Profile page. */
export const businessProfileWords = {
	title: 'Business profile',
	introduction: (organisationName: string) =>
		`How ${organisationName} is found when someone asks their Claude for a trade in a place, ` +
		'such as “I need a builder in London”. Once published, anyone signed in to Your Business Today can find it and read it.',
	published: 'Published: anyone signed in can find this profile.',
	notPublished: 'Not published: only people on the organisation can see this profile.',
	publish: 'Publish profile',
	withdraw: 'Withdraw profile',
	save: 'Save profile',
	empty: 'No business profile yet.',
	notGiven: 'Not given'
} as const;
