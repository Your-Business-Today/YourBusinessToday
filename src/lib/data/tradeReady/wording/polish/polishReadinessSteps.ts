import type { MakingTaxDigitalWording } from '../makingTaxDigitalWordingType';
import { polishDayAndMonth } from './polishMonths';

export const polishReadinessSteps: Pick<MakingTaxDigitalWording, 'steps' | 'diary'> = {
	steps: {
		software: {
			label: 'Wybierz program z listy uznanej przez HMRC',
			detail: 'Niektóre są darmowe przy prostej dokumentacji. Arkusz kalkulacyjny działa tylko z programem pośredniczącym, który wysyła raporty.'
		},
		recordAsYouGo: {
			label: 'Zapisuj każdą wpłatę i każdy koszt na bieżąco',
			detail: 'Każda sprzedaż i każdy koszt trafia do programu, a nie do pudełka na koniec roku. Fotografuj paragony od razu.'
		},
		workAccount: {
			label: 'Używaj osobnego konta bankowego do pracy',
			detail: 'Większość programów może je odczytywać bezpośrednio, co załatwia za Ciebie większość zapisów.'
		},
		statements: {
			label: 'Co miesiąc zapisuj zaświadczenia CIS',
			detail: 'Wpisz kwotę brutto i potrącony CIS, aby raporty i zwrot zgadzały się z tym, co zgłosili zleceniodawcy.'
		},
		signUp: {
			label: 'Zapisz się do Making Tax Digital na GOV.UK',
			detail: 'HMRC wyśle Ci list, ale zapisać się musisz sam, przed terminem pierwszego raportu.'
		},
		agent: {
			label: 'Powiedz o tym księgowemu',
			detail: 'Jeśli ktoś składa Twoje zeznanie, ustalcie, kto wysyła raporty, i upoważnij go jako swojego agenta.'
		}
	},
	diary: {
		label: 'Wpisz cztery terminy raportów do telefonu',
		detail: (dueDays) => `${dueDays.map(polishDayAndMonth).join(', ')}. Ustaw przypomnienie tydzień przed każdym.`
	}
};
