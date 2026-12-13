import type { ItemWording } from '../itemWordingType';
import { deductionAnswers } from '../../checklistAnswers';

export const romanianPaidRightItems: Record<'taxReference' | 'cisRegistration' | 'statements' | 'grossPayment' | 'companyDeductions', ItemWording> = {
	taxReference: {
		title: () => 'Ai un UTR de la HMRC',
		why: () => 'Unique Taxpayer Reference este un număr de 10 cifre. Îți trebuie ca să te înregistrezi la CIS, să depui declarația și să ceri rambursări.',
		how: ({ figures }) =>
			`Înregistrează-te la Self Assessment ca liber profesionist pe GOV.UK. Durează cam 15 minute. UTR-ul vine prin poștă, de obicei în ${figures.taxReferenceWaitDays} zile lucrătoare, mai mult dacă ești în străinătate. Te-ai blocat? Sună la linia Self Assessment: ${figures.selfAssessmentHelpline}.`
	},
	cisRegistration: {
		title: () => 'Ești înregistrat la CIS ca subcontractor',
		why: ({ answers, figures, tiedUp }) =>
			answers.deduction === deductionAnswers.unregistered
				? `Ți se reține ${figures.unregisteredRate} în loc de ${figures.registeredRate}. Asta înseamnă aproximativ ${tiedUp} pe an blocați până depui declarația. Nu sunt pierduți, dar nici în contul tău.`
				: `Dacă nu ești înregistrat, contractorii trebuie să rețină ${figures.unregisteredRate} în loc de ${figures.registeredRate}.`,
		how: ({ figures }) =>
			`După ce ai UTR-ul, înregistrează-te online sau sună la linia CIS: ${figures.cisHelpline}. Apoi dă fiecărui contractor numele, UTR-ul și numărul National Insurance, ca să te poată verifica.`
	},
	statements: {
		title: () => 'Păstrezi fiecare extras lunar CIS',
		why: () => 'Fiecare extras dovedește impozitul deja plătit pentru tine. Fără ele e mai greu să-l recuperezi.',
		how: ({ figures }) =>
			`Contractorii trebuie să ți-l dea în ${figures.statementDueDays} zile de la sfârșitul lunii fiscale, care se termină pe 5, deci până pe ${figures.statementDueDay}. Dacă lipsește unul, cere-l. Fotografiază-le pe toate și păstrează-le într-un dosar pentru fiecare an fiscal.`,
		toolLink: 'Înregistrează extrasele'
	},
	grossPayment: {
		title: () => 'Verifică dacă poți fi plătit fără rețineri (gross)',
		why: () => 'Cu statutul gross payment nu ți se reține nimic, așa că banii rămân în contul tău până la termenul de plată a impozitului.',
		how: ({ figures }) =>
			`De obicei îți trebuie cel puțin ${figures.grossTurnoverPerPerson} pe an din lucrări de construcții (fără TVA și materiale), plătiți printr-un cont bancar, și declarații și plăți la timp. Aplică online sau sună la ${figures.cisHelpline}.`,
		toolLink: 'Verifică dacă te califici'
	},
	companyDeductions: {
		title: () => 'Firma ta recuperează CIS prin salarizare',
		why: () => 'O firmă limited nu recuperează CIS prin declarație. Îl scade din PAYE-ul datorat în fiecare lună.',
		how: () => 'Programul de salarizare trimite lunar un Employer Payment Summary cu CIS-ul reținut. Întreabă pe cine se ocupă de salariile tale.'
	}
};
