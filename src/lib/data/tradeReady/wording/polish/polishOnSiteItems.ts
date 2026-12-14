import type { ItemWording } from '../itemWordingType';

export const polishOnSiteItems: Record<'insurance' | 'siteCard' | 'rightToWork', ItemWording> = {
	insurance: {
		title: () => 'Masz ubezpieczenie OC (public liability)',
		why: () => 'Większość zleceniodawców nie wpuści Cię bez niego na budowę, a jeden wypadek bez ubezpieczenia może Cię kosztować wszystko.',
		how: () => 'Sprawdź, jakiej sumy wymagają zleceniodawcy, często od £2m do £5m. Trzymaj polisę w telefonie.'
	},
	siteCard: {
		title: () => 'Twoja karta CSCS jest ważna',
		why: () => 'Większość budów nie wpuści Cię bez ważnej karty dla Twojego zawodu.',
		how: () => 'Sprawdź teraz datę ważności i ustaw przypomnienie trzy miesiące wcześniej.'
	},
	rightToWork: {
		title: () => 'Możesz udowodnić prawo do pracy',
		why: () => 'Zleceniodawcy muszą to sprawdzić, a brak dokumentu może opóźnić rozpoczęcie pracy.',
		how: () => 'Miej gotowe do wysłania zdjęcie paszportu albo share code, jeśli go masz.'
	}
};
