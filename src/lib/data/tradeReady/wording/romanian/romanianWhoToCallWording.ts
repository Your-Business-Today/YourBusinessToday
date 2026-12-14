import type { WhoToCallWording } from '../whoToCallWordingType';

export const romanianWhoToCallWording: WhoToCallWording = {
	heading: 'Pe cine suni',
	lead: (opensAtHour, closesAtHour) =>
		`Numerele oficiale HMRC, de luni până vineri, ${opensAtHour}:00–${closesAtHour}:00. Liniile sunt cele mai libere dimineața devreme și cele mai aglomerate în ianuarie. Convorbirile sunt în engleză.`,
	helplinesLabel: 'Liniile telefonice HMRC',
	selfAssessmentHeading: 'Linia Self Assessment',
	selfAssessmentCovers: 'Înregistrare, UTR, declarații, plăți în avans, amenzi.',
	cisHeading: 'Linia CIS',
	cisCovers: 'Înregistrarea la CIS, statutul gross payment, rețineri lipsă.',
	callNumber: (number) => `Sună la ${number}`,
	haveReadyHeading: 'Înainte să suni, pregătește',
	haveReadyItems: ['Numărul National Insurance', 'UTR-ul, dacă îl ai', 'Adresa și data nașterii', 'Orice scrisoare HMRC pentru care suni'],
	noReadOut: 'HMRC nu îți citește UTR-ul la telefon. Ți-l trimite prin poștă.',
	ratherNotPhoneHeading: 'Nu vrei să suni?',
	ratherNotPhone: 'Folosește chatul HMRC pe GOV.UK sau aplicația gratuită HMRC ca să vezi UTR-ul, codul fiscal și impozitul datorat.',
	fakeCallHeading: 'Cum recunoști un apel fals de la HMRC',
	fakeCall:
		'HMRC nu te va amenința niciodată cu arestarea, nu-ți va cere să plătești cu carduri cadou sau criptomonede și nu-ți va trimite SMS cu un link pentru rambursare. Închide și sună tu la numărul de mai sus. Ai încredere doar în numerele de pe GOV.UK.',
	freeHelpHeading: 'Ajutor gratuit și independent',
	freeHelp: {
		cisGuide: { label: 'Ghidul GOV.UK despre CIS', purpose: 'ce este schema și cum funcționează (în engleză)' },
		moneyHelper: { label: 'MoneyHelper', purpose: 'pentru sfaturi despre bani' },
		taxAid: { label: 'TaxAid', purpose: 'pentru ajutor fiscal gratuit dacă ai venituri mici' }
	},
	freeHelpAfter: 'Pentru orice e complicat, vorbește cu un contabil.'
};
