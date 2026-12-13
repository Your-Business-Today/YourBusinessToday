import type { InvoiceWording } from '../invoiceWordingType';
import { englishInvoicePaper } from '../english/englishInvoicePaper';

export const romanianInvoiceWording: InvoiceWording = {
	heading: 'Generator de facturi',
	lead: 'Completează, verifică totalurile, apoi tipărește sau salvează ca PDF. Salvat doar pe acest telefon, nu se trimite nicăieri.',
	you: 'Datele tale',
	to: 'Pentru cine',
	job: 'Lucrarea',
	fields: {
		name: 'Numele tău sau al firmei',
		address: 'Adresa ta',
		taxReference: 'Numărul tău fiscal (UTR, opțional)',
		vatNumber: 'Codul tău de TVA',
		contractorName: 'Numele contractorului',
		contractorAddress: 'Adresa contractorului',
		number: 'Numărul facturii',
		date: 'Data facturii',
		period: 'Perioada lucrării (date sau săptămâna care se încheie)',
		site: 'Adresa șantierului sau a lucrării'
	},
	linesHeading: 'Ce facturezi',
	linesHint: 'Pune materialele pe un rând separat: CIS se reține doar din manoperă.',
	description: 'Descriere',
	type: 'Tip',
	kinds: { labour: 'Manoperă', materials: 'Materiale' },
	amount: 'Suma fără TVA',
	addLine: 'Adaugă un rând',
	removeLine: 'Șterge rândul',
	cisLabel: 'CIS reținut de contractor',
	cisChoices: {
		registered: { label: '20%', detail: 'Înregistrat la CIS' },
		unregistered: { label: '30%', detail: 'Neînregistrat' },
		gross: { label: 'Nimic', detail: 'Statut gross payment' }
	},
	vatLabel: 'Ești înregistrat pentru TVA?',
	vatChoices: {
		none: { label: 'Nu', detail: '' },
		reverseCharge: { label: 'Da, taxare inversă', detail: 'Contractorul e înregistrat pentru TVA și CIS și nu e beneficiarul final' },
		standard: { label: 'Da, TVA normal', detail: 'Proprietar de casă sau beneficiar final' }
	},
	vatRates: (rate) => `TVA-ul e arătat la cota standard de ${rate}. Unele lucrări, cum ar fi construcția de case noi, au altă cotă: verifică cu contabilul.`,
	print: 'Tipărește sau salvează ca PDF',
	missing: (fields) => `Încă lipsesc: ${fields}`,
	ready: 'Are tot ce îi trebuie unei facturi.',
	missingNames: {
		name: 'numele tău',
		address: 'adresa ta',
		contractorName: 'numele contractorului',
		contractorAddress: 'adresa contractorului',
		number: 'numărul facturii',
		date: 'data facturii',
		period: 'perioada lucrării',
		amount: 'o sumă',
		vatNumber: 'codul tău de TVA'
	},
	paper: englishInvoicePaper,
	paperInEnglish: 'Factura propriu-zisă se tipărește în engleză, pentru că merge la un contractor din Regatul Unit.'
};
