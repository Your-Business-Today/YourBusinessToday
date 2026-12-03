/** Where a picked firm opens: its own page, with its directors, what we know of them and the warmest way in. */
export function pickedFirmPage(companyNumber: string): string {
	return `/clients/picked/${encodeURIComponent(companyNumber)}`;
}
