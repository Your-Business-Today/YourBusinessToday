/** The query parameters an emailed link carries to the confirm page, and the form fields its Continue button sends back. */
export const emailLinkFields = {
	tokenHash: 'token_hash',
	linkType: 'type',
	next: 'next'
} as const;
