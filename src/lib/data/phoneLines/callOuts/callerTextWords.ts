function firstNameOf(engineerName: string): string {
	return engineerName.trim().split(/\s+/)[0];
}

/** What the caller is sent when an engineer accepts their call-out, in Nigel's words (22 Dec 2026). */
export function acceptedText(companyName: string, engineerName: string): string {
	return `${companyName}: ${firstNameOf(engineerName)} has accepted your call-out and will be with you shortly.`;
}

/** What a caller who agreed to it is sent after a finished call-out, in Nigel's words, with the opt-out Jeremy asked for (23 Dec 2026). */
export function reviewText(companyName: string, engineerName: string, reviewLink: string): string {
	return (
		`${firstNameOf(engineerName)} from ${companyName} helped you recently with your emergency. We strive for improvement, ` +
		`please could you leave us a 1-minute review with your honest opinion: ${reviewLink} Reply STOP to opt out`
	);
}
