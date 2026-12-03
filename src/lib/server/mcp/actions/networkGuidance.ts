/** How a staff member's Claude reads who we know near a director, and uses it. */
export const readNetworkGuidance =
	'Answers "who do we know near this director" and "what is the warmest way in". It lists everyone ' +
	'the person or company is connected to, how and since when, and the shortest route to them from ' +
	'one of our own people, across connections, careers and the people who sit on each company, every ' +
	'step naming the screenshot it was read from. Say the route to the staff member as it is given; ' +
	'never add a step it does not show. Drafting an approach, name the common ground the route gives, ' +
	'such as the person you both know or the body you are both in, and suggest an introduction ' +
	'through them where the route runs through someone else.';

/** What the approach draft is told about the network, beside what read_person gives. */
export const approachNetworkSentence =
	'read_person ends with their network and the warmest way in from one of our own people: where ' +
	'there is common ground, such as someone we both know, a past employer or a trade body, name it ' +
	'in the opening line, and where the route runs through someone else, say in the call plan to ask ' +
	'them for an introduction first. Never invent common ground the network does not show.';
