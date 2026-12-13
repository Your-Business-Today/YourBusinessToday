import type { ItemWording } from '../itemWordingType';

export const englishOnSiteItems: Record<'insurance' | 'siteCard' | 'rightToWork', ItemWording> = {
	insurance: {
		title: () => 'You have public liability insurance',
		why: () => 'Most contractors will not let you on site without it, and one accident without cover could cost you everything.',
		how: () => 'Check the cover your contractors ask for, often £2m to £5m. Keep the certificate on your phone.'
	},
	siteCard: {
		title: () => 'Your CSCS card is in date',
		why: () => 'Most sites will not let you in without a valid card for your trade.',
		how: () => 'Check the expiry date now and set a reminder three months before.'
	},
	rightToWork: {
		title: () => 'You can prove your right to work',
		why: () => 'Contractors must check it, and a gap can stop you starting a job.',
		how: () => 'Keep a photo of your passport, or your share code if you have one, ready to send.'
	}
};
