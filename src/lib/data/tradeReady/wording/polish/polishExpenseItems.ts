import type { ExpenseItemId } from '../../expenses/expenseItems';
import type { Choice } from '../refundWordingType';
import { polishTradeExpenseItems } from './polishTradeExpenseItems';

const item = (label: string, detail: string): Choice => ({ label, detail });

export const polishExpenseItems: Record<ExpenseItemId, Choice> = {
	tools: item('Narzędzia ręczne i elektronarzędzia', 'Narzędzia kupione do pracy i ich naprawy.'),
	ppe: item('Środki ochrony (PPE)', 'Kask, buty ochronne, rękawice, kamizelka odblaskowa, ochrona oczu i uszu.'),
	workwear: item('Odzież robocza', 'Kombinezony, odzież ochronna lub ubrania z logo firmy. Nie zwykłe ubrania.'),
	materials: item(
		'Materiały i zużywalne, za które płacisz',
		'Tylko gdy nie zapewnia ich zleceniodawca. Pokaż materiały w osobnej pozycji na fakturze: CIS potrąca się tylko od robocizny.'
	),
	phone: item('Telefon i internet', 'Służbowa część rachunku.'),
	training: item('Szkolenia i opłaty za karty', 'Kursy utrzymujące aktualne umiejętności w Twoim zawodzie i opłaty za karty, takie jak CSCS.'),
	insurance: item('Ubezpieczenie firmy', 'OC (public liability) i ubezpieczenie narzędzi.'),
	admin: item('Księgowy, programy i opłaty bankowe', 'Opłaty za księgowość i zeznanie, program do Making Tax Digital i opłaty za konto firmowe.'),
	vanRunning: item(
		'Koszty utrzymania vana',
		'Paliwo, ubezpieczenie, naprawy, serwis, MOT i podatek drogowy. Wybierz to albo stawkę za milę dla tego samego vana, nie oba.'
	),
	vanBought: item(
		'Van kupiony w tym roku',
		'Van (nie samochód osobowy) kupiony do pracy zwykle można odliczyć w roku zakupu. Nie, jeśli używasz dla niego stawki za milę.'
	),
	parking: item('Parkingi, opłaty drogowe i congestion charge', 'W podróżach służbowych. Dozwolone obok stawki za milę. Nie mandaty.'),
	...polishTradeExpenseItems
};
