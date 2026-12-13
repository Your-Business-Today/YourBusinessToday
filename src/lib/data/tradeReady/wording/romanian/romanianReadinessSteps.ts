import type { MakingTaxDigitalWording } from '../makingTaxDigitalWordingType';
import { romanianDayAndMonth } from './romanianMonths';

export const romanianReadinessSteps: Pick<MakingTaxDigitalWording, 'steps' | 'diary'> = {
	steps: {
		software: {
			label: 'Alege un program de pe lista recunoscută de HMRC',
			detail: 'Unele sunt gratuite pentru evidențe simple. Un tabel Excel merge doar cu un program-punte care trimite rapoartele.'
		},
		recordAsYouGo: {
			label: 'Notează fiecare plată și cheltuială pe loc',
			detail: 'Fiecare vânzare și cheltuială intră în program, nu într-o cutie la sfârșitul anului. Fotografiază bonurile pe loc.'
		},
		workAccount: {
			label: 'Folosește un cont bancar separat pentru lucru',
			detail: 'Majoritatea programelor îl pot citi direct, ceea ce face o mare parte din evidență în locul tău.'
		},
		statements: {
			label: 'Notează lunar extrasele CIS',
			detail: 'Pune suma brută și CIS-ul reținut, ca rapoartele și rambursarea să se potrivească cu ce au raportat contractorii.'
		},
		signUp: {
			label: 'Înscrie-te la Making Tax Digital pe GOV.UK',
			detail: 'HMRC îți scrie, dar tot tu trebuie să te înscrii înainte de termenul primului raport.'
		},
		agent: {
			label: 'Spune-i contabilului',
			detail: 'Dacă cineva îți face declarația, stabiliți cine trimite rapoartele și autorizează-l ca agent.'
		}
	},
	diary: {
		label: 'Pune cele patru termene de raport în telefon',
		detail: (dueDays) => `${dueDays.map(romanianDayAndMonth).join(', ')}. Pune o alarmă cu o săptămână înainte de fiecare.`
	}
};
