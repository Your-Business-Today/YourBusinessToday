import type { MakingTaxDigitalWording } from '../makingTaxDigitalWordingType';
import { romanianReadinessSteps } from './romanianReadinessSteps';

export const romanianMakingTaxDigitalWording: MakingTaxDigitalWording = {
	heading: 'Ești pregătit pentru Making Tax Digital?',
	lead: 'Making Tax Digital for Income Tax înseamnă să-ți ții evidența într-un program și să trimiți la HMRC un scurt raport la fiecare trei luni. Verifică de când te privește, apoi pregătește-te.',
	limitedCompany:
		'Firma ta nu intră în Making Tax Digital for Income Tax. Te privește personal doar dacă ai și venituri ca liber profesionist sau din chirii.',
	turnoverLabel: 'Cifra de afaceri ca liber profesionist pentru un an fiscal întreg',
	turnoverHint: 'Tot ce ai fost plătit, înainte de CIS și de cheltuieli. Nu profitul.',
	rentLabel: 'Chirii din proprietăți, dacă ai',
	rentHint: 'Înainte de cheltuieli. Lasă gol dacă nu ai. Salariul de la un angajator nu se pune.',
	taxYearLabel: 'Pentru ce an fiscal?',
	taxYearHint: 'HMRC decide după declarația de cu doi ani înainte de fiecare dată de început.',
	qualifyingIncome: 'Venitul tău luat în calcul',
	qualifyingIncomeDetail: 'Cifra de afaceri plus chiriile, înainte de cheltuieli.',
	verdicts: {
		inNow: {
			headline: () => 'Intri deja',
			detail: ({ taxYear, threshold, appliesFrom }) => `Declarația ta pentru ${taxYear} arată peste ${threshold}, deci intri de la ${appliesFrom}.`
		},
		from: {
			headline: ({ appliesFrom }) => `Intri de la ${appliesFrom}`,
			detail: ({ taxYear, threshold, daysAway }) => `Declarația ta pentru ${taxYear} va arăta peste ${threshold}. Mai sunt ${daysAway} zile.`
		},
		notYet: {
			headline: () => 'Nu după suma de anul acesta',
			detail: ({ taxYear, threshold, appliesFrom }) =>
				`Pentru ${appliesFrom} HMRC cere peste ${threshold} în declarația pentru ${taxYear}. Verifică din nou la fiecare declarație nouă.`
		}
	},
	typeToSee: 'Pune cifra de afaceri ca să vezi când începi.',
	nextUpdate: 'Următorul raport trimestrial',
	nextUpdateDetail: (dueOn, daysAway) => `${dueOn}, peste ${daysAway} zile. Declarația anuală se depune tot până pe 31 ianuarie.`,
	penalty: 'Amenda pentru rapoarte întârziate',
	penaltyDetail: (points, penalty) => `Un punct pentru fiecare raport întârziat. La ${points} puncte plătești ${penalty} și câte ${penalty} pentru fiecare întârziere după aceea.`,
	readyHeading: 'Pregătește-te',
	readyLead: 'Bifează fiecare punct când îl rezolvi. Salvat doar pe acest telefon.',
	readyScore: (ready, total) => `${ready} din ${total} gata`,
	...romanianReadinessSteps
};
