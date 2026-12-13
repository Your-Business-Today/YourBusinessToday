import { businessForms } from '../../grossStatus/grossStatusAnswers';
import type { GrossStatusWording } from '../grossStatusWordingType';

export const romanianGrossStatusWording: GrossStatusWording = {
	heading: 'Poți fi plătit fără rețineri?',
	lead: 'Cu statutul gross payment contractorii nu-ți mai rețin CIS din plată. Îți plătești singur impozitul la termen. Răspunde la câteva întrebări ca să vezi dacă treci cele trei teste ale HMRC.',
	formLabel: 'Cum lucrezi?',
	forms: { soleTrader: 'Liber profesionist', partnership: 'Asociere (partnership)', limitedCompany: 'Firmă limited' },
	peopleLabel: { partnership: 'Câți asociați sunt?', limitedCompany: 'Câți directori sunt?' },
	turnoverLabel: 'Lucrări de construcții plătite ție în ultimele 12 luni',
	turnoverHint: {
		soleTrader: 'Înainte de reținerea CIS. Fără TVA și materiale.',
		business: 'Înainte de reținerea CIS. Fără TVA și materiale. Pentru o asociere sau firmă, totalul afacerii.'
	},
	replies: { yes: 'Da', no: 'Nu', unsure: 'Nu știu' },
	questions: {
		registered: { question: 'Ești înregistrat la CIS ca subcontractor?', hint: 'Trebuie să fii înregistrat înainte să aplici.' },
		bankAccount: {
			question: 'Faci lucrări de construcții în Regatul Unit și îți conduci afacerea printr-un cont bancar?',
			hint: 'Contractorii plătesc în cont, iar tu plătești cheltuielile de lucru din el. Acesta este testul de afacere.'
		},
		returnsOnTime: {
			question: 'În ultimele 12 luni, ai depus la timp fiecare declarație fiscală?',
			hint: 'Self Assessment și orice declarații CIS, PAYE, TVA sau Corporation Tax pe care tu sau firma trebuie să le depuneți. Face parte din testul de conformitate.'
		},
		paidOnTime: {
			question: 'În ultimele 12 luni, ai plătit tot impozitul la timp?',
			hint: 'Inclusiv impozitul tău sau al firmei pentru Self Assessment, PAYE, CIS sau TVA. HMRC poate trece cu vederea unele scăpări mici; GOV.UK spune care.'
		}
	},
	tests: { registered: 'Înregistrat la CIS', business: 'Testul de afacere', turnover: 'Testul de cifră de afaceri', compliance: 'Testul de conformitate' },
	verdicts: {
		pass: { headline: 'Se pare că te califici', detail: 'Cu aceste răspunsuri treci toate cele trei teste. Decizia o ia HMRC.' },
		fail: { headline: 'Încă nu', detail: 'Rezolvă punctele marcate mai jos, apoi verifică din nou.' },
		check: { headline: 'Verifică întâi acestea', detail: 'Nimic nu te exclude, dar nu ești sigur de unele răspunsuri.' }
	},
	typeToSee: 'Răspunde la întrebări ca să vezi dacă te califici.',
	turnoverNeeded: 'Cifra de afaceri necesară',
	turnoverNeededDetail: ({ perPerson, people, form, wholeBusiness }) => {
		if (form === businessForms.soleTrader) return `${perPerson} pe an.`;
		const who = form === businessForms.partnership ? 'asociați' : 'directori';
		return `${perPerson} pentru fiecare dintre cei ${people} ${who} sau ${wholeBusiness} pentru toată afacerea, oricare e mai mică.`;
	},
	closeCompany: (controllers, perPerson) =>
		`Dacă firma e controlată de ${controllers} persoane sau mai puțin, HMRC poate testa în schimb ${perPerson} pentru fiecare dintre ele.`,
	shortBy: 'Îți lipsesc',
	kept: 'Rămân în schimb în contul tău',
	keptDetail: (eachMonth, rate) => `Aproximativ ${eachMonth} pe lună care nu se mai rețin la ${rate}. Impozitul rămâne datorat, așa că pune-l deoparte.`,
	applyHeading: 'Cum aplici',
	apply: (helpline) =>
		`Aplică online prin contul fiscal de afaceri HMRC sau sună la linia CIS: ${helpline}. Pregătește numărul fiscal și detaliile lucrărilor din ultimele 12 luni.`,
	keepingHeading: 'Cum îl păstrezi',
	keeping: (months) =>
		`HMRC verifică în fiecare an că încă treci testele. Dacă întârzii declarații sau plăți, ți-l poate retrage, iar apoi aștepți ${months} luni până poți aplica din nou.`
};
