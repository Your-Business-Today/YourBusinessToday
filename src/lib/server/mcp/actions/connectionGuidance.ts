/** How a staff member's Claude records who is connected to whom from a screenshot. */
export const recordConnectionsGuidance =
	'For a screenshot kept with record_capture that shows who someone knows: mutual connections, a ' +
	'team page, recommendations, co-directors, a client list. First call match_network_people with ' +
	'every person it names: each is offered as someone already on the People register or as new. ' +
	'Show the staff member the matches and ask which are the same person; never decide a namesake ' +
	'is the same person yourself. Give a confirmed match as personId and anyone new as ' +
	'newPersonName; a new name that is already on the register is refused until the staff member ' +
	'says it is someone else (isConfirmedNew). Give yourself, the staff member, as isOurselves, so ' +
	'a route can start from one of our own people. Give an organisation by name, with its clientId ' +
	'where it is a lead or client and its Companies House number where you know it. Business ' +
	'capacity only. People added here are met through the network and are never approached by the ' +
	'daily run. Saving the same capture again replaces what it gave before.';

export const matchNetworkPeopleGuidance =
	'Reads only. For each name a screenshot gives, lists everyone on the People register with that ' +
	'name, with the companies they sit on and the organisations their career names, and says ' +
	'whether one of them is at the organisation given. Put the choices to the staff member before ' +
	'record_connections: a match is never taken without their yes.';
