import type { ItemWording } from '../itemWordingType';
import { deductionAnswers } from '../../checklistAnswers';

export const polishPaidRightItems: Record<'taxReference' | 'cisRegistration' | 'statements' | 'grossPayment' | 'companyDeductions', ItemWording> = {
	taxReference: {
		title: () => 'Masz numer UTR z HMRC',
		why: () => 'Unique Taxpayer Reference to 10-cyfrowy numer. Potrzebujesz go do rejestracji w CIS, złożenia zeznania i odzyskania zwrotu.',
		how: ({ figures }) =>
			`Zarejestruj się w Self Assessment jako samozatrudniony na GOV.UK. Zajmuje to około 15 minut. UTR przychodzi pocztą, zwykle w ciągu ${figures.taxReferenceWaitDays} dni roboczych, dłużej, jeśli jesteś za granicą. Problem? Zadzwoń na infolinię Self Assessment: ${figures.selfAssessmentHelpline}.`
	},
	cisRegistration: {
		title: () => 'Jesteś zarejestrowany w CIS jako podwykonawca',
		why: ({ answers, figures, tiedUp }) =>
			answers.deduction === deductionAnswers.unregistered
				? `Potrącane jest ${figures.unregisteredRate} zamiast ${figures.registeredRate}. To około ${tiedUp} rocznie zamrożone do czasu złożenia zeznania. Nie przepada, ale nie ma tego na Twoim koncie.`
				: `Jeśli nie jesteś zarejestrowany, zleceniodawcy muszą potrącać ${figures.unregisteredRate} zamiast ${figures.registeredRate}.`,
		how: ({ figures }) =>
			`Gdy masz UTR, zarejestruj się online albo zadzwoń na infolinię CIS: ${figures.cisHelpline}. Potem podaj każdemu zleceniodawcy imię i nazwisko, UTR i numer National Insurance, aby mógł Cię zweryfikować.`
	},
	statements: {
		title: () => 'Zachowujesz każde miesięczne zaświadczenie CIS',
		why: () => 'Każde zaświadczenie to dowód podatku już zapłaconego za Ciebie. Bez nich trudniej go odzyskać.',
		how: ({ figures }) =>
			`Zleceniodawcy muszą je wydać w ciągu ${figures.statementDueDays} dni od końca miesiąca podatkowego, który kończy się 5., czyli do ${figures.statementDueDay}. dnia. Jeśli któregoś brakuje, poproś o nie. Zrób zdjęcie każdego i trzymaj je w jednym folderze na rok podatkowy.`,
		toolLink: 'Zapisz swoje zaświadczenia'
	},
	grossPayment: {
		title: () => 'Sprawdź, czy możesz dostawać zapłatę bez potrąceń (gross)',
		why: () => 'Ze statusem gross payment nic nie jest potrącane, więc pieniądze zostają na Twoim koncie aż do terminu podatku.',
		how: ({ figures }) =>
			`Zwykle potrzebujesz co najmniej ${figures.grossTurnoverPerPerson} rocznie z prac budowlanych (bez VAT i materiałów), płatności przez konto bankowe oraz terminowych zeznań i wpłat. Złóż wniosek online lub zadzwoń: ${figures.cisHelpline}.`,
		toolLink: 'Sprawdź, czy się kwalifikujesz'
	},
	companyDeductions: {
		title: () => 'Twoja spółka odzyskuje CIS przez listę płac',
		why: () => 'Spółka limited nie odzyskuje CIS w zeznaniu. Odlicza go od PAYE, które płaci co miesiąc.',
		how: () => 'Program do płac wysyła co miesiąc Employer Payment Summary z potrąconym CIS. Zapytaj osobę, która prowadzi Twoje płace.'
	}
};
