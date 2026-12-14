import type { TradeExpenseId } from '../../expenses/tradeExpenses';
import type { Choice } from '../refundWordingType';

const item = (label: string, detail: string): Choice => ({ label, detail });

export const polishTradeExpenseItems: Record<TradeExpenseId, Choice> = {
	plantHire: item('Wynajem sprzętu i małych maszyn', 'Młoty, zagęszczarki, piły i minikoparki wynajmowane do zlecenia.'),
	plantCards: item('Odnowienie kart CPCS lub NPORS', 'Odnowienie kart na sprzęt, które już masz do pracy.'),
	groundConsumables: item('Tarcze i materiały zużywalne', 'Tarcze diamentowe, tarcze tnące, sznurki i farba do znakowania.'),
	testEquipment: item('Mierniki i kalibracja', 'Miernik wielofunkcyjny, wskaźnik napięcia, tester i coroczna kalibracja.'),
	schemeFees: item('Opłaty za schematy i karty', 'Członkostwo w competent person scheme i karta ECS.'),
	wiringRegulations: item('Aktualizacje przepisów elektrycznych', 'Aktualne wydanie BS 7671 i kursy uzupełniające, gdy masz już uprawnienia.'),
	gasSafe: item('Rejestracja Gas Safe i egzaminy', 'Coroczna rejestracja, legitymacja i ponowne egzaminy ACS.'),
	plumbingTools: item('Narzędzia specjalistyczne i kalibracja', 'Zaciskarki, zestaw do zamrażania rur, analizator spalin i jego coroczna kalibracja.'),
	fittings: item('Złączki i materiały zużywalne', 'Lut, topnik, taśma PTFE i złączki, za które płacisz sam.'),
	mixers: item('Mieszadła, szczudła i podesty', 'Mieszadła, szczudła tynkarskie, podesty i kozły.'),
	finishingTools: item('Pace, packi i szpachelki', 'Wymiana zużytych narzędzi do wykańczania.'),
	beads: item('Narożniki, siatka i wiadra', 'Materiały zużywalne, za które płacisz sam.'),
	saws: item('Piły, brzeszczoty i ostrzenie', 'Ukośnice i zagłębiarki, zapasowe tarcze i ostrzenie.'),
	nailGun: item('Gaz do gwoździarki, gwoździe i łączniki', 'Naboje gazowe, gwoździe, wkręty i łączniki, za które płacisz sam.'),
	jigs: item('Frezy, szablony i przyrządy', 'Przyrządy do montażu drzwi i blatów oraz frezy.'),
	brickTools: item('Kielnie, poziomice, sznurki i szpilki', 'Wymiana zużytych narzędzi ręcznych.'),
	brickMixers: item('Betoniarki i gilotyny do bloczków', 'Kupione lub wynajęte do zlecenia.'),
	cutterBlades: item('Tarcze do przecinarek', 'Tarcze diamentowe i tarcze tnące.'),
	brushes: item('Pędzle, wałki i agregaty malarskie', 'Wraz z serwisem agregatu i dyszami.'),
	dustSheets: item('Folie ochronne i taśmy', 'Materiały zużywalne, za które płacisz sam.'),
	decoratorAccess: item('Drabiny, schodki i rusztowania', 'Sprzęt do pracy na wysokości kupiony lub wynajęty do zlecenia.'),
	harness: item('Szelki i sprzęt chroniący przed upadkiem', 'Wraz z coroczną kontrolą.'),
	roofAccess: item('Drabiny dachowe i wynajem rusztowań', 'Sprzęt do pracy na wysokości kupiony lub wynajęty do zlecenia.'),
	torchOn: item('Sprzęt do papy, gaz i nożyce', 'Palniki, gaz, nożyce do łupka i rozrywacze.')
};
