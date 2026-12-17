/** How much a business that connected by itself may keep before staff link it: what the first terms call its limits. */
export const selfDeclaredLimits = {
	mostBrainPages: 300,
	mostBrainFiles: 100,
	largestFileByteCount: 10 * 1024 * 1024
} as const;

const largestFileMegabytes = selfDeclaredLimits.largestFileByteCount / (1024 * 1024);

export const selfDeclaredLimitRefusals = {
	tooManyPages: `A business that connected by itself keeps at most ${selfDeclaredLimits.mostBrainPages} brain pages until Your Business Today links it. Nothing was filed. Book a call at the contact page to go further.`,
	tooManyFiles: `A business that connected by itself keeps at most ${selfDeclaredLimits.mostBrainFiles} files until Your Business Today links it. Nothing was granted.`,
	fileTooLarge: `A business that connected by itself sends files of at most ${largestFileMegabytes} MB until Your Business Today links it. Nothing was granted.`,
	anotherBusiness: 'Your login reaches only the business you opened for yourself. Give its organisationId, as list_organisations gives it. Nothing was done.'
} as const;
