import type { ItemWording } from '../itemWordingType';

export const romanianSavingItems: Record<'refund' | 'workCosts' | 'workAccount' | 'setAside', ItemWording> = {
	refund: {
		title: () => 'Verifică dacă ți se cuvine o rambursare CIS',
		why: ({ figures }) =>
			`${figures.registeredRate} este adesea mai mult decât impozitul tău real, după ce se socotesc suma neimpozabilă și cheltuielile. Diferența îți revine.`,
		how: () => 'Folosește verificarea rambursării. Rambursarea se cere prin declarația Self Assessment, deci dacă depui devreme, primești banii devreme.',
		toolLink: 'Deschide verificarea rambursării'
	},
	workCosts: {
		title: () => 'Îți ții evidența cheltuielilor de lucru',
		why: ({ figures }) =>
			`Fiecare £100 de cheltuieli trecute îți economisește cel puțin ${figures.savingOnEveryHundredPounds} din impozit și National Insurance. Cheltuielile netrecute se pierd definitiv.`,
		how: ({ figures }) =>
			`Păstrează bonurile pentru scule, echipament de protecție, haine de lucru, dubă, combustibil, telefon și cursuri. Cu mașina sau duba proprie poți trece ${figures.firstMilesRate} pe milă pentru primele ${figures.firstMiles} mile în loc de combustibil. Ajunge o poză cu telefonul.`,
		toolLink: 'Vezi ce poți trece pentru meseria ta'
	},
	workAccount: {
		title: () => 'Folosești un cont separat pentru banii de lucru',
		why: () => 'Îți simplifică evidența și îți dovedește venitul dacă întreabă HMRC. Statutul gross cere oricum plăți printr-un cont bancar.',
		how: () => 'Deschide un al doilea cont curent doar pentru lucru. Cere tuturor contractorilor să plătească în el și plătește cheltuielile de lucru din el.'
	},
	setAside: {
		title: () => 'Pui bani deoparte pentru impozit',
		why: () => 'O factură mare în ianuarie îi prinde nepregătiți pe subcontractori mai des decât orice altceva.',
		how: () => 'Mută un procent fix din fiecare plată într-un cont de economii separat chiar în ziua în care vine. Ultimul calcul al impozitului îți arată procentul potrivit.'
	}
};
