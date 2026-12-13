import type { ShellWording } from '../shellWordingType';

export const romanianShellWording: ShellWording = {
	sectionsLabel: 'Secțiuni Trade Ready',
	tools: {
		refundCheck: 'Rambursare',
		checklist: 'Lista mea',
		expenses: 'Cheltuieli',
		grossStatus: 'Statut gross',
		makingTaxDigital: 'MTD',
		invoice: 'Factură',
		statements: 'Extrase CIS',
		setUp: 'Primii pași',
		keyDates: 'Termene',
		whoToCall: 'Pe cine suni',
		account: 'Contul meu'
	},
	pageTitle: 'Trade Ready: listă CIS și instrumente gratuite pentru subcontractori | Your Business Today',
	pageDescription:
		'Instrumente gratuite și pe înțeles pentru subcontractorii din construcții din Regatul Unit: verifică rambursarea CIS și primește o listă ordonată după bani. Fără cont, nimic nu pleacă de pe telefonul tău.',
	sourceLine: (checkedOn) => `Sursa: GOV.UK, verificat ${checkedOn}`,
	sourcesLine: (checkedOn, taxYear) => `Sursa: GOV.UK, verificat ${checkedOn}. Anul fiscal ${taxYear}.`,
	stillToVerify: '(de confirmat)',
	guidanceOnly: (region, checkedOn) =>
		`Trade Ready oferă îndrumări generale, nu consultanță fiscală. Nu depune nimic la HMRC și nu este software HMRC. Sumele sunt pentru ${region}. Fiecare sumă este verificată pe GOV.UK; ultima verificare ${checkedOn}.`,
	region: 'Anglia, Țara Galilor și Irlanda de Nord',
	languageLabel: 'Limba',
	translationNote: 'Traducerea în română așteaptă verificarea unui vorbitor nativ. Sumele și datele sunt aceleași ca în versiunea în engleză.'
};
