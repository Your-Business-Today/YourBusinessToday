import type { PositionGiven } from './contractPosition';

/** Where a company with no positions of its own starts: the stances most UK service businesses hold, for it to edit. */
export const starterContractPositions: PositionGiven[] = [
	{
		topic: 'Limitation of liability',
		stance: 'Our total liability is capped at the fees paid in the twelve months before the claim, and we are never liable for indirect or consequential loss or lost profits.',
		fallback: 'A cap of up to twice the annual fees.'
	},
	{
		topic: 'Indemnities',
		stance: 'We give no uncapped indemnities; any indemnity is limited to third-party claims caused by our own breach and sits within the liability cap.',
		fallback: 'An uncapped indemnity only for our own infringement of a third party’s intellectual property.'
	},
	{
		topic: 'Payment terms',
		stance: 'Invoices are paid within 30 days, with statutory interest on late payment and the right to suspend work after 14 days overdue.',
		fallback: 'Up to 45 days for a large customer.'
	},
	{
		topic: 'Term and termination',
		stance: 'Either side may end the contract on 30 days’ notice, or at once for a material breach not put right within 14 days; work done to the end is paid for.',
		fallback: 'Up to 90 days’ notice.'
	},
	{
		topic: 'Intellectual property',
		stance: 'We keep what we owned before and our general know-how and tools; the customer owns what is made only for it, once paid for.',
		fallback: 'A perpetual licence to the customer of our tools as they sit inside what we made.'
	},
	{
		topic: 'Data protection',
		stance: 'Where we process personal data for the customer we do so as its processor under UK GDPR terms, and our liability for data claims sits within the cap.',
		fallback: 'A separate, higher cap for data claims, not unlimited.'
	},
	{
		topic: 'Governing law and disputes',
		stance: 'The law of England and Wales, with the courts of England and Wales deciding any dispute.',
		fallback: 'Mediation before going to court.'
	},
	{
		topic: 'Exclusivity and restrictions',
		stance: 'We accept no exclusivity and no restriction on working for others, and no non-solicitation of staff longer than six months.',
		fallback: 'Non-solicitation of staff for up to twelve months.'
	}
];
