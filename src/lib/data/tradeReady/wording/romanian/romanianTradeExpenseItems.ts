import type { TradeExpenseId } from '../../expenses/tradeExpenses';
import type { Choice } from '../refundWordingType';

const item = (label: string, detail: string): Choice => ({ label, detail });

export const romanianTradeExpenseItems: Record<TradeExpenseId, Choice> = {
	plantHire: item('Închiriere de utilaje și mașini mici', 'Ciocane, plăci compactoare, fierăstraie și miniexcavatoare închiriate pentru o lucrare.'),
	plantCards: item('Reînnoirea cardurilor CPCS sau NPORS', 'Reînnoirea cardurilor de utilaje pe care le ai deja pentru lucru.'),
	groundConsumables: item('Discuri și consumabile', 'Discuri diamantate, discuri de tăiere, sfori și vopsea de marcaj.'),
	testEquipment: item('Aparate de măsură și calibrare', 'Tester multifuncțional, detector de tensiune, unitate de verificare și calibrarea anuală.'),
	schemeFees: item('Taxe pentru scheme și carduri', 'Abonamentul la competent person scheme și cardul ECS.'),
	wiringRegulations: item('Actualizări ale normelor electrice', 'Ediția actuală BS 7671 și cursuri de actualizare, când ești deja calificat.'),
	gasSafe: item('Înregistrare Gas Safe și evaluări', 'Înregistrarea anuală, legitimația și reevaluările ACS.'),
	plumbingTools: item('Scule speciale și calibrare', 'Scule de presare, kit de înghețat țevi, analizor de gaze arse și calibrarea lui anuală.'),
	fittings: item('Fitinguri și consumabile', 'Fludor, decapant, bandă PTFE și fitinguri plătite de tine.'),
	mixers: item('Malaxoare, catalige și podețe', 'Mixere cu paletă, catalige, podețe și capre.'),
	finishingTools: item('Gletiere, hașuri și spacluri', 'Înlocuirea sculelor de finisaj uzate.'),
	beads: item('Profile, plasă și găleți', 'Consumabile plătite de tine.'),
	saws: item('Fierăstraie, pânze și ascuțire', 'Fierăstraie circulare și cu șină, pânze de schimb și ascuțire.'),
	nailGun: item('Gaz pentru pistol, cuie și elemente de fixare', 'Cartușe de gaz, cuie, șuruburi și elemente de fixare plătite de tine.'),
	jigs: item('Freze, dispozitive și șabloane', 'Dispozitive pentru montat uși și blaturi și freze.'),
	brickTools: item('Mistrii, nivele, sfori și cuie', 'Înlocuirea sculelor de mână uzate.'),
	brickMixers: item('Betoniere și ghilotine pentru blocuri', 'Cumpărate sau închiriate pentru o lucrare.'),
	cutterBlades: item('Discuri pentru debitoare', 'Discuri diamantate și discuri de tăiere.'),
	brushes: item('Pensule, role și pompe de vopsit', 'Inclusiv revizia pompei și duzele.'),
	dustSheets: item('Folii de protecție și bandă', 'Consumabile plătite de tine.'),
	decoratorAccess: item('Scări, scărițe și schele', 'Echipament de acces cumpărat sau închiriat pentru o lucrare.'),
	harness: item('Hamuri și echipament antecădere', 'Inclusiv inspecția anuală.'),
	roofAccess: item('Scări de acoperiș și închiriere de schele', 'Echipament de acces cumpărat sau închiriat pentru o lucrare.'),
	torchOn: item('Echipament pentru membrană, gaz și foarfeci', 'Arzătoare, gaz, foarfeci pentru ardezie și extractoare.')
};
