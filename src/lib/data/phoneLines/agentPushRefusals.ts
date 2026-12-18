export const agentPushRefusals = {
	pushNotKnown: 'The push must be one read from the phone lines page or read_phone_line_agent_pushes.',
	alreadyDecided: 'That push has already been decided, so nothing was done.',
	agentNotHeld: "The line holds no voice agent assistant id, so there is no agent to push to. Set it under how the line rings the team.",
	nothingToPush: "The line's greeting is already what its voice agent was last known to hold, so there is nothing to push.",
	alreadyWaiting: "A push of this line's greeting is already waiting for approval: approve or decline it first.",
	greetingChangedSince: "The line's greeting has changed since this push was asked for. Decline it and ask again, so what is approved is what is sent.",
	agentKeyNotSet: "The voice agent's key (VAPI_PRIVATE_KEY) is not set on the site, so nothing was read or sent."
} as const;
