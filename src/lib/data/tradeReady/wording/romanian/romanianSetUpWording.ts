import type { SetUpWording } from '../setUpWordingType';
import { romanianDayAndMonth } from './romanianMonths';

export const romanianSetUpWording: SetUpWording = {
	heading: 'Primii pași ca subcontractor',
	lead: ({ registeredRate, unregisteredRate }) =>
		`De la zero până la o reținere de ${registeredRate} în loc de ${unregisteredRate}. Majoritatea oamenilor o fac într-o seară, apoi așteaptă o singură scrisoare.`,
	stepsLabel: 'Pașii de început',
	getReadyHeading: 'Pregătește acestea',
	getReadyItems: [
		'Numărul National Insurance (pe fluturașul de salariu, P60 sau în aplicația HMRC)',
		'Adresa de acasă și data nașterii',
		'Data la care ai început sau vei începe să lucrezi pe cont propriu',
		'Meseria ta',
		'Un număr de telefon și o adresă de e-mail'
	],
	registerHeading: 'Înregistrează-te la Self Assessment',
	register:
		'Pe GOV.UK caută „register for Self Assessment” și alege varianta pentru liber profesioniști. Te vei conecta la contul HMRC online sau îți vei face unul. Durează cam 15 minute.',
	registerWhy: (registerBy) =>
		`Fă-o imediat ce începi. Cel târziu pe ${romanianDayAndMonth(registerBy)} după anul fiscal în care ai început, altfel riști o amendă.`,
	waitHeading: 'Așteaptă scrisoarea cu UTR',
	wait: (workingDays) =>
		`HMRC îți trimite prin poștă Unique Taxpayer Reference, de obicei în ${workingDays} zile lucrătoare, mai mult dacă ești în străinătate. După emitere apare și în aplicația gratuită HMRC. Cam așa arată scrisoarea:`,
	letterLabel: 'Scrisoare exemplu cu un UTR de 10 cifre în colțul din dreapta sus',
	letterOffice: 'Scrisoare de la fisc',
	letterReference: 'Unique Taxpayer Reference',
	letterWelcome: 'Bun venit la Self Assessment',
	exampleOnly: 'Doar exemplu',
	waitWhy: 'UTR-ul are mereu 10 cifre. E diferit de numărul National Insurance, care conține litere. Păstrează scrisoarea.',
	cisHeading: 'Înregistrează-te la CIS ca subcontractor',
	cisBeforeNumber: 'Cu UTR-ul, înregistrează-te online pe GOV.UK sau sună la linia CIS:',
	tellHeading: 'Anunță fiecare contractor',
	tell: ({ registeredRate, unregisteredRate }) =>
		`Dă-le numele, UTR-ul și numărul National Insurance. Te verifică la HMRC, apoi rețin ${registeredRate} în loc de ${unregisteredRate}. Dacă au reținut deja ${unregisteredRate}, primești diferența înapoi prin declarație.`,
	paperworkHeading: 'Pune actele în ordine',
	paperwork: (returnDueOn, makingTaxDigitalThreshold) =>
		`Un cont bancar separat pentru lucru, un dosar pentru extrasele CIS lunare și bonuri și o alarmă pentru ${romanianDayAndMonth(returnDueOn)}. Dacă ești plătit cu peste ${makingTaxDigitalThreshold} pe an, alege și un program pentru Making Tax Digital.`,
	seeKeyDates: 'Vezi termenele',
	companyHeading: 'Lucrezi prin propria firmă limited?',
	company:
		'Firma primește propriul UTR prin poștă după înființarea la Companies House. Se înregistrează ca angajator și ca subcontractor CIS și recuperează CIS lunar prin salarizare. Merită făcut cu un contabil.'
};
