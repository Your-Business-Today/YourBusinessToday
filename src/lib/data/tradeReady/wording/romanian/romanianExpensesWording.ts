import type { ExpensesWording } from '../expensesWordingType';
import { romanianExpenseItems } from './romanianExpenseItems';

export const romanianExpensesWording: ExpensesWording = {
	heading: 'Ce cheltuieli poți trece',
	lead: 'Pune sume anuale aproximative pentru ce plătești pentru lucru și vezi cât economisești. Nimic nu pleacă de pe telefonul tău.',
	tradeLabel: 'Meseria ta',
	forYourTrade: 'Pentru meseria ta',
	everyTrade: 'Pentru orice meserie',
	gettingToSite: 'Drumul la șantier',
	perYear: '£ pe an',
	milesLabel: 'Mile de lucru cu mașina sau duba proprie anul acesta',
	milesHint: ({ firstRate, firstMiles, laterRate }) =>
		`${firstRate} pe milă pentru primele ${firstMiles} mile, apoi ${laterRate}. Acoperă combustibil, asigurare și uzură. Drumul de acasă la șantier se acceptă de obicei când fiecare șantier e temporar.`,
	milesUnit: 'mile',
	items: romanianExpenseItems,
	total: 'Cheltuielile tale însumează',
	typeToSee: 'Pune cât cheltui ca să vezi cât economisești.',
	mileageRow: 'Deducere pentru mile',
	mileageDetail: (miles) => `${miles} mile la tarifele GOV.UK. Incluse în total.`,
	saved: 'Impozit și National Insurance economisite',
	savedDetail: (pay, payFrom) => `Față de a nu trece nimic, la aproximativ ${pay} pe an plătiți ție (${payFrom}).`,
	payFromAnswer: 'mijlocul intervalului tău de câștig, o estimare aproximativă',
	payFromGuess: 'o estimare aproximativă până răspunzi la întrebările din listă',
	mileageAndVan: 'Ai trecut și mile, și costurile dubei',
	mileageAndVanDetail: 'Pentru fiecare vehicul, treci fie tariful pe milă, fie costurile reale, nu ambele. E în regulă dacă sunt vehicule diferite.',
	tradingAllowance: 'În schimb, trading allowance',
	tradingAllowanceDetail: (allowance, saving) =>
		`Cheltuielile tale sunt sub ${allowance}, așa că poți trece în schimb o sumă fixă de ${allowance}. Asta economisește aproximativ ${saving}. Nu le poți trece pe amândouă.`,
	limitedCompany:
		'Lucrezi printr-o firmă, deci firma trece aceste cheltuieli, nu tu, iar economia arătată e calculată ca și cum ai fi liber profesionist. Dă lista celui care ține contabilitatea firmei.',
	useInRefundCheck: (total) => `Folosește ${total} în verificarea rambursării`,
	privateShare: 'Trece doar partea de lucru pentru lucrurile pe care le folosești și personal, cum ar fi duba sau telefonul.',
	notAllowedHeading: 'De obicei nu se acceptă',
	notAllowed: [
		'Haine obișnuite, chiar dacă le porți doar la lucru',
		'Amenzi de parcare și de viteză',
		'Drumul la o bază permanentă la care mergi zilnic',
		'Mâncare și băutură într-o zi obișnuită de lucru. Mesele într-o deplasare cu cazare se acceptă de obicei.',
		'Cursuri pentru o meserie nouă. Perfecționarea în meseria actuală se acceptă.',
		'Partea personală a oricărui lucru pe care îl folosești și în scop personal'
	],
	keepRecords: (years) => `Fă o poză fiecărui bon. HMRC îți poate cere evidența timp de ${years} ani după termenul de 31 ianuarie.`,
	govukLink: 'Ce spune GOV.UK că poți trece'
};
