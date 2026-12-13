import type { InvoiceWording } from '../invoiceWordingType';
import { englishInvoicePaper } from '../english/englishInvoicePaper';

export const polishInvoiceWording: InvoiceWording = {
	heading: 'Kreator faktury',
	lead: 'Wypełnij, sprawdź sumy, a potem wydrukuj lub zapisz jako PDF. Zapisane tylko na tym telefonie, nigdzie nie wysyłane.',
	you: 'Twoje dane',
	to: 'Dla kogo',
	job: 'Zlecenie',
	fields: {
		name: 'Imię i nazwisko lub nazwa firmy',
		address: 'Twój adres',
		taxReference: 'Twój numer podatnika (UTR, opcjonalnie)',
		vatNumber: 'Twój numer VAT',
		contractorName: 'Nazwa zleceniodawcy',
		contractorAddress: 'Adres zleceniodawcy',
		number: 'Numer faktury',
		date: 'Data faktury',
		period: 'Okres pracy (daty lub tydzień kończący się)',
		site: 'Adres budowy lub zlecenia'
	},
	linesHeading: 'Za co wystawiasz fakturę',
	linesHint: 'Materiały wpisz w osobnej pozycji: CIS potrąca się tylko od robocizny.',
	description: 'Opis',
	type: 'Rodzaj',
	kinds: { labour: 'Robocizna', materials: 'Materiały' },
	amount: 'Kwota bez VAT',
	addLine: 'Dodaj pozycję',
	removeLine: 'Usuń pozycję',
	cisLabel: 'CIS potrącany przez zleceniodawcę',
	cisChoices: {
		registered: { label: '20%', detail: 'Zarejestrowany w CIS' },
		unregistered: { label: '30%', detail: 'Niezarejestrowany' },
		gross: { label: 'Nic', detail: 'Status gross payment' }
	},
	vatLabel: 'Czy jesteś zarejestrowany do VAT?',
	vatChoices: {
		none: { label: 'Nie', detail: '' },
		reverseCharge: { label: 'Tak, odwrotne obciążenie', detail: 'Zleceniodawca jest zarejestrowany do VAT i CIS i nie jest odbiorcą końcowym' },
		standard: { label: 'Tak, zwykły VAT', detail: 'Właściciel domu lub odbiorca końcowy' }
	},
	vatRates: (rate) => `VAT jest pokazany według stawki podstawowej ${rate}. Niektóre prace, na przykład budowa nowych domów, mają inną stawkę: sprawdź z księgowym.`,
	print: 'Drukuj lub zapisz jako PDF',
	missing: (fields) => `Jeszcze brakuje: ${fields}`,
	ready: 'Ma wszystko, czego potrzebuje faktura.',
	missingNames: {
		name: 'Twojego imienia i nazwiska',
		address: 'Twojego adresu',
		contractorName: 'nazwy zleceniodawcy',
		contractorAddress: 'adresu zleceniodawcy',
		number: 'numeru faktury',
		date: 'daty faktury',
		period: 'okresu pracy',
		amount: 'kwoty',
		vatNumber: 'Twojego numeru VAT'
	},
	paper: englishInvoicePaper,
	paperInEnglish: 'Sama faktura drukuje się po angielsku, bo trafia do brytyjskiego zleceniodawcy.'
};
