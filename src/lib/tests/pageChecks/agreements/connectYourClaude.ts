import { connectSectionHeadings, connectYourClaudePath, connectYourClaudeTitle } from '$lib/data/connectYourClaude';
import { discoveryCallLabel } from '$lib/data/discoveryCall';
import { publicConnectorAddress } from '$lib/onboarding/onboarding';
import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

export const connectYourClaudeAgreement: PageAgreement = {
	route: connectYourClaudePath,
	agreed:
		'How anyone who has never spoken to us connects their own Claude, public and with no sign-in: the connector address, the steps for each plan ending in signing in or creating an account, the one prompt, and what to do with no Claude yet.',
	visits: [
		{
			name: 'as anyone sees it',
			address: connectYourClaudePath,
			isSignedIn: false,
			isEmpty: false,
			madeUp: () => nothingMadeUp,
			mustShow: [connectYourClaudeTitle, publicConnectorAddress, connectSectionHeadings.plans, connectSectionHeadings.prompt],
			mustOffer: ['Copy', 'Copy the prompt', discoveryCallLabel]
		}
	]
};
