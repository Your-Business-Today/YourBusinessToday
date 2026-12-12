import { madeUpLeads } from '../madeUp/madeUpCompanies';
import { followUpRow } from '../madeUp/madeUpFollowUps';
import { salesRegisterHolding } from './salesRegisterData';
import type { PageAgreement } from './pageAgreement';

const [firstLead] = madeUpLeads;
const address = '/leads';
const daysOverdue = 3;

export const leadsAgreement: PageAgreement = {
	route: '/leads',
	agreed:
		'The register of everyone we hope to work for: each company with its first contact, where it came from, who brought it in and its stage, the follow-ups that are due, and a way to add a lead.',
	visits: [
		{
			name: 'with leads on the register',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => salesRegisterHolding(madeUpLeads, [followUpRow(firstLead, 'Send the proposal', daysOverdue)]),
			mustShow: [
				'Leads',
				'Everyone we hope to work for, until they sign.',
				'Alder & Finch Joinery',
				'Morgan Alder',
				'Brought in by Priya Nair',
				'Send the proposal'
			],
			mustOffer: ['Add as a lead', 'Alder & Finch Joinery', 'Research with your Claude']
		},
		{
			name: 'with nobody on the register yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => salesRegisterHolding([], []),
			mustShow: ['Leads', 'Nobody at this stage yet.'],
			mustOffer: ['Add as a lead', 'Research with your Claude', 'Search Companies House by trade']
		}
	]
};
