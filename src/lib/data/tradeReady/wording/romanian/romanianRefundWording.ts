import type { RefundWording } from '../refundWordingType';

export const romanianRefundWording: RefundWording = {
	heading: 'Ți se cuvine o rambursare CIS?',
	lead: 'Trei răspunsuri rapide. Fără cont. Nimic nu pleacă de pe telefonul tău.',
	plainCis: 'CIS înseamnă Construction Industry Scheme. Contractorii rețin impozit din plata ta înainte să o primești.',
	paidLabel: 'Totalul plătit ție înainte de reținerea CIS',
	paidHint: 'Din anul fiscal curent de până acum sau pe tot anul trecut. Ajunge o sumă aproximativă.',
	rateLabel: 'Cât ți se reține?',
	rateChoices: {
		registered: { label: '20%', detail: 'Înregistrat la CIS' },
		unregistered: { label: '30%', detail: 'Încă neînregistrat' },
		unsure: { label: 'Nu știu', detail: 'Vom folosi 20%' }
	},
	exactToggle: 'Știu suma exactă reținută',
	exactLabel: 'CIS reținut (din extrasele tale)',
	costsLabel: 'Cheltuielile tale de lucru',
	costsHint: 'Scule, dubă, combustibil, telefon, echipament de protecție, materiale. Nu știi? Pune 0. Majoritatea subcontractorilor cheltuie mai mult decât cred.',
	typeToSee: 'Scrie cât ai fost plătit ca să vezi estimarea.',
	owed: 'Ți s-ar putea cuveni aproximativ',
	owe: 'S-ar putea să datorezi aproximativ',
	nothingEitherWay: 'Nu se datorează nimic, nici într-o parte, nici în alta',
	tiedUp: 'Blocați de cota de 30%',
	tiedUpDetail: 'Reținuți, dar nedatorați. Înregistrează-te la CIS și nu se mai rețin.',
	lostIfNothingDone: 'Pierduți dacă nu faci nimic',
	lostDetail: (lateFiling, daily, years) =>
		`O declarație întârziată costă ${lateFiling} din prima zi, apoi ${daily} pe zi după trei luni. După ${years} ani rambursarea se pierde definitiv.`,
	yourTax: 'Impozitul tău și National Insurance',
	yourTaxDetail: (taxYear) => `Calculat pe profitul tău pentru ${taxYear}.`,
	deducted: 'CIS reținut',
	claimAdvice: 'O ceri prin declarația Self Assessment. Depune devreme, primești banii devreme.',
	oweAdvice: 'Pune deoparte suma pentru 31 ianuarie. Verifică mai întâi că ai trecut toate cheltuielile.',
	guidance:
		'Îndrumare, nu consultanță. O estimare aproximativă. Nu include alte venituri, împrumuturi studențești și plățile în avans (payments on account). Suma reală o calculează declarația ta.',
	example: (refund) => `Exemplu: £30,000 plătiți, 20% reținut, £3,000 cheltuieli. Înapoi aproximativ ${refund}.`,
	startChecklist: 'Vreau lista completă',
	openChecklist: 'Deschide lista mea',
	checklistPromise: '2 minute. Ordonată după bani.',
	workingsHeading: 'Vezi cum s-a calculat',
	workingRows: {
		profit: 'Profit (plăți minus cheltuieli)',
		personalAllowance: 'Suma neimpozabilă (Personal Allowance)',
		taxableProfit: 'Profit impozabil',
		incomeTax: 'Impozit pe venit',
		class4: 'National Insurance clasa 4',
		due: 'Total impozit și NI de plată',
		deducted: 'CIS deja reținut',
		difference: 'Diferența'
	},
	class2Note: (smallProfitsThreshold, weeklyRate) =>
		`Profitul este sub ${smallProfitsThreshold}, așa că poți plăti voluntar clasa 2, ${weeklyRate} pe săptămână, ca să-ți protejezi pensia de stat. Nu este inclusă mai sus.`
};
