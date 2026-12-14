import { withNoSecondStep, withSecondStepGiven, withSecondStepToGive } from '../madeUp/madeUpSecondSteps';
import type { PageAgreement } from './pageAgreement';

const accountAddress = '/account';
const secondStepAddress = '/account/second-step';

export const accountAgreement: PageAgreement = {
	route: '/account',
	agreed:
		'The signed-in person\'s account: their email address, their display name with a way to edit it, a way to sign out, and how they give their second step at sign-in, with a way to change it.',
	visits: [
		{
			name: 'with emailed codes on',
			address: accountAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: withSecondStepGiven,
			mustShow: ['Account', 'sam.carter@example.test', 'Display name', 'Two-step sign-in', 'On, with a code emailed to sam.carter@example.test'],
			mustOffer: ['Sign out', 'Edit profile', 'Change two-step sign-in']
		}
	]
};

export const secondStepAgreement: PageAgreement = {
	route: '/account/second-step',
	agreed:
		'Two-step sign-in: with no second step yet, the two to choose from, an authenticator app or a code by email, with a way to start each, which every signed-in person must add before anything else; once one is added and this sign-in has not given it, where to type the code, a way to have it emailed when it is emailed, a way to ask an administrator for a way back in, and a way to sign out.',
	visits: [
		{
			name: 'an account holder who must add one',
			address: secondStepAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: withNoSecondStep,
			mustShow: ['Two-step sign-in', 'Every Your Business Today login adds a second step before anything else', 'Authenticator app', 'Code by email', 'A code sent to sam.carter@example.test each time you sign in.'],
			mustOffer: ['Use an authenticator app', 'Email me codes', 'Sign out']
		},
		{
			name: 'giving an emailed code at sign-in',
			address: secondStepAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: withSecondStepToGive,
			mustShow: ['Two-step sign-in', 'Type the code we email to sam.carter@example.test.', 'Code'],
			mustOffer: ['Continue', 'Email me a code', 'Ask an administrator for a way back in', 'Sign out']
		}
	]
};
