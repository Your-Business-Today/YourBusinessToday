import type { ExpenseItemId } from '../../expenses/expenseItems';
import type { Choice } from '../refundWordingType';
import { romanianTradeExpenseItems } from './romanianTradeExpenseItems';

const item = (label: string, detail: string): Choice => ({ label, detail });

export const romanianExpenseItems: Record<ExpenseItemId, Choice> = {
	tools: item('Scule de mână și electrice', 'Sculele cumpărate pentru lucru și reparațiile lor.'),
	ppe: item('Echipament de protecție (PPE)', 'Cască, bocanci de protecție, mănuși, vestă reflectorizantă, protecție pentru ochi și urechi.'),
	workwear: item('Haine de lucru', 'Salopete, îmbrăcăminte de protecție sau haine cu sigla firmei. Nu haine obișnuite.'),
	materials: item(
		'Materiale și consumabile plătite de tine',
		'Doar când contractorul nu le asigură. Arată materialele pe un rând separat pe factură: CIS se reține doar din manoperă.'
	),
	phone: item('Telefon și internet', 'Partea de lucru din factură.'),
	training: item('Cursuri și taxe pentru carduri', 'Cursuri care îți țin la zi meseria actuală și taxe pentru carduri precum CSCS.'),
	insurance: item('Asigurarea afacerii', 'Răspundere civilă (public liability) și asigurarea sculelor.'),
	admin: item('Contabil, programe și comisioane bancare', 'Taxe pentru contabilitate și declarație, program pentru Making Tax Digital și comisioanele contului de lucru.'),
	vanRunning: item(
		'Costurile dubei',
		'Combustibil, asigurare, reparații, revizii, MOT și taxa de drum. Folosește asta sau tariful pe milă pentru aceeași dubă, nu ambele.'
	),
	vanBought: item(
		'Dubă cumpărată anul acesta',
		'O dubă (nu un autoturism) cumpărată pentru lucru se poate trece de obicei în anul cumpărării. Nu și dacă folosești tariful pe milă pentru ea.'
	),
	parking: item('Parcare, taxe de drum și congestion charge', 'În drumurile de lucru. Se acceptă pe lângă tariful pe milă. Nu și amenzile.'),
	...romanianTradeExpenseItems
};
