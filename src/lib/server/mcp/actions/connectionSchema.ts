import { connectionHows, networkConnectionLimits } from '$lib/data/networkConnectionRules';
import { networkOrganisationKinds } from '$lib/data/profileFactRules';
import { objectSchema, textField } from '../actionTypes';

const endSchema = objectSchema({
	personId: textField('Someone already on the People register, as match_network_people or read_person gives them'),
	isOurselves: { type: 'boolean', description: 'True when this end is you, the staff member, as one of our own people' },
	newPersonName: textField(`Someone not on the register, as the screenshot names them, at most ${networkConnectionLimits.longestPersonName} characters`),
	isConfirmedNew: { type: 'boolean', description: 'True once the staff member has said a namesake on the register is not this person' },
	organisation: textField('An organisation, as the screenshot names it'),
	organisationKind: { type: 'string', enum: networkOrganisationKinds, description: 'What kind of organisation; company when left out' },
	clientId: textField('The lead or client the organisation is, where it is one'),
	companyNumber: textField('Its Companies House number, where you know it')
});

const connectionSchema = objectSchema(
	{
		from: endSchema,
		to: endSchema,
		how: { type: 'string', enum: connectionHows, description: 'How they are connected' },
		since: textField('Since when, as YYYY-MM or YYYY where the screenshot gives it')
	},
	['from', 'to', 'how']
);

export const recordConnectionsSchema = objectSchema(
	{
		captureId: textField('The capture the connections were read from'),
		connections: { type: 'array', items: connectionSchema, description: `1 to ${networkConnectionLimits.mostConnections} connections` }
	},
	['captureId', 'connections']
);

export const matchNetworkPeopleSchema = objectSchema(
	{
		names: {
			type: 'array',
			description: `Up to ${networkConnectionLimits.mostNamesToMatch} people a screenshot names`,
			items: objectSchema({ name: textField('Their name'), organisation: textField('Where the screenshot says they work') }, ['name'])
		}
	},
	['names']
);
