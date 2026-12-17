export type ClaudePlanSteps = { plans: string; steps: string[] };

const addTheConnector =
	'Open Claude, go to Customize › Connectors and choose Add custom connector.';
const pasteTheAddress = 'Name it Your Business Today and paste the connector address above.';
const signInAsYourself = 'Choose Connect and sign in with the account you use for this portal.';

/** The steps for each Claude plan, ending with how the person signs in once the connector is added. */
export function claudePlanStepsSigningIn(signIn: string): ClaudePlanSteps[] {
	return [
		{ plans: 'Pro and Max', steps: [addTheConnector, pasteTheAddress, signIn] },
		{
			plans: 'Team and Enterprise',
			steps: [
				'An Owner or Primary Owner adds the connector for your organisation first, with the address above. On Enterprise, anyone whose role manages access to Libraries can add it too.',
				'Each person then finds Your Business Today under Customize › Connectors and connects it.',
				signIn
			]
		},
		{
			plans: 'Free',
			steps: ['A Free plan allows one custom connector, so remove any other first.', addTheConnector, pasteTheAddress, signIn]
		}
	];
}

export const claudePlanSteps = claudePlanStepsSigningIn(signInAsYourself);

export const claudeAbilities = [
	'Raise a request on one of your projects, in your own words.',
	'Read where your requests stand and what was last said on them.',
	'Reply when YBT asks you something, without opening the portal.'
];

export const desktopNote =
	'Claude desktop shares the connectors you add on claude.ai, so connect it once there.';

/** For a person who has never used Claude: how to get one, before the plan steps make sense. */
export const noClaudeYetSteps = [
	'Claude is an AI assistant made by Anthropic. Open claude.ai in your browser and create an account with your work email.',
	'A Free account is enough to connect Your Business Today. A paid plan lets it read more of your own tools.',
	'Then follow the steps for your plan under Connect it on your Claude plan, and run your one prompt.'
];

export const exportInsteadNote =
	'Cannot connect it, or your Claude belongs to a workplace that will not add a connector? Your own Claude can write up how your business works, and you send us the file.';
export const exportInsteadLabel = 'Send an export instead';
