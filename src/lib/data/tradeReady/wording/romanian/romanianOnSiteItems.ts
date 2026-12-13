import type { ItemWording } from '../itemWordingType';

export const romanianOnSiteItems: Record<'insurance' | 'siteCard' | 'rightToWork', ItemWording> = {
	insurance: {
		title: () => 'Ai asigurare de răspundere civilă (public liability)',
		why: () => 'Majoritatea contractorilor nu te lasă pe șantier fără ea, iar un singur accident fără asigurare te poate costa tot.',
		how: () => 'Verifică ce acoperire cer contractorii, adesea între £2m și £5m. Ține certificatul în telefon.'
	},
	siteCard: {
		title: () => 'Cardul tău CSCS este valabil',
		why: () => 'Majoritatea șantierelor nu te lasă să intri fără un card valabil pentru meseria ta.',
		how: () => 'Verifică acum data de expirare și pune-ți o alarmă cu trei luni înainte.'
	},
	rightToWork: {
		title: () => 'Îți poți dovedi dreptul la muncă',
		why: () => 'Contractorii trebuie să-l verifice, iar o lipsă te poate opri să începi o lucrare.',
		how: () => 'Ține pregătită o poză cu pașaportul sau share code-ul, dacă ai unul, ca să le poți trimite.'
	}
};
