import { withNoSecondStep, withSecondStepGiven, withSecondStepToGive, withStaffToSetUp } from '../madeUp/madeUpSecondSteps';
import type { PageAgreement } from './pageAgreement';

const accountAddress = '/account';
const secondStepAddress = '/account/second-step';

export const accountAgreement: PageAgreement = {
	route: '/account',
	agreed:
		'The signed-in person\'s account: their email address, their display name with a way to edit it, a way to sign out, and whether two-step sign-in is on and how, with a way to add it or remove it.',
	visits: [
		{
			name: 'with two-step sign-in off',
			address: accountAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: withNoSecondStep,
			mustShow: ['Account', 'sam.carter@example.test', 'Display name', 'Two-step sign-in', 'Off: your password alone signs you in'],
			mustOffer: ['Sign out', 'Edit profile', 'Add two-step sign-in']
		},
		{
			name: 'with emailed codes on',
			address: accountAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: withSecondStepGiven,
			mustShow: ['Two-step sign-in', 'On, with a code emailed to sam.carter@example.test'],
			mustOffer: ['Sign out', 'Edit profile', 'Remove two-step sign-in']
		}
	]
};

export const secondStepAgreement: PageAgreement = {
	route: '/account/second-step',
	agreed:
		'Two-step sign-in: with no second step yet, the two to choose from, an authenticator app or a code by email, with a way to start each, and a way to leave it for now unless the person is staff, who must add one first; once one is added and this sign-in has not given it, where to type the code, a way to have it emailed when it is emailed, a way to ask an administrator for a way back in, and a way to sign out.',
	visits: [
		{
			name: 'choosing a second step',
			address: secondStepAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: withNoSecondStep,
			mustShow: ['Two-step sign-in', 'Authenticator app', 'Code by email', 'A code sent to sam.carter@example.test each time you sign in.'],
			mustOffer: ['Use an authenticator app', 'Email me codes', 'Sign out', 'Not now']
		},
		{
			name: 'a member of staff who must add one',
			address: secondStepAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: withStaffToSetUp,
			mustShow: ['Two-step sign-in', 'Your Business Today staff add a second step before anything else', 'Authenticator app', 'Code by email'],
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
