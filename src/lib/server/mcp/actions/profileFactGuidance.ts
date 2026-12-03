/** How a staff member's Claude saves what it read from a screenshot of someone's profile. */
export const saveProfileFactsGuidance =
	'Keep the screenshot with record_capture first, then look at it with read_held_upload before ' +
	'it is filed, or list_captures afterwards. You read the screenshot yourself; Your Business Today ' +
	'calls no AI model. Give every job, board seat, education, membership and volunteering it shows ' +
	'as positions, with the organisation as the profile names it and the dates as YYYY-MM or YYYY; ' +
	'where the organisation is a lead or client on the register give its clientId, and its ' +
	'Companies House number where you know it, so no company is kept twice. Give qualifications, ' +
	'skills, languages, awards and talks as credentials. Business capacity only: leave out anything ' +
	'about health, politics, religion, union membership, family or private life, which the server ' +
	'refuses by name, and never describe their photo. Record only what the screenshot shows, never ' +
	'a guess. Show the staff member what you read before you save it. Saving the same capture again ' +
	'replaces what it gave before; a headline, location or about left out is left as it was.';
