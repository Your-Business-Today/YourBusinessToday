import { claudePlanStepsSigningIn } from '$lib/portal/connectingClaude';

/** The public page where anyone connects their own Claude to Your Business Today, with no one to write to first. */
export const connectYourClaudePath = '/connect';

export const connectYourClaudeTitle = 'Connect your Claude';

const signInOrCreateAccount =
	'Choose Connect, then sign in, or create your account with your work email. There is no one to write to first.';

export const publicClaudePlanSteps = claudePlanStepsSigningIn(signInOrCreateAccount);

export const connectYourClaudeIntroduction =
	'See your own business in Your Business Today before you talk to anyone. Add our connector to your Claude, sign in, and run one prompt: your Claude maps how your business works and asks you before anything is written.';

export const connectSectionHeadings = {
	address: 'Copy the connector address',
	plans: 'Connect it on your Claude plan',
	prompt: 'Run your one prompt',
	noClaudeYet: 'No Claude yet?'
} as const;

export const onePromptExplanation =
	'Once your Claude is connected, paste this into a new chat. It maps how your business works as your workflow map. Run it again whenever your business changes: your Claude reads what we already hold and asks you only for what is still missing.';

export const talkFirstNote = 'Rather talk to a person first?';
