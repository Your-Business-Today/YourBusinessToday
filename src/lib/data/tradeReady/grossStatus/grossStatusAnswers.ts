export type BusinessForm = 'soleTrader' | 'partnership' | 'limitedCompany';

export type GrossReply = 'yes' | 'no' | 'unsure';

export type GrossQuestion = 'registered' | 'bankAccount' | 'returnsOnTime' | 'paidOnTime';

export type GrossReplies = Partial<Record<GrossQuestion, GrossReply>>;

export type GrossStatusAnswers = { form: BusinessForm; people: number; turnover: number | null; replies: GrossReplies };

export const businessForms = {
	soleTrader: 'soleTrader',
	partnership: 'partnership',
	limitedCompany: 'limitedCompany'
} as const satisfies Record<BusinessForm, BusinessForm>;

export const grossReplies = { yes: 'yes', no: 'no', unsure: 'unsure' } as const satisfies Record<GrossReply, GrossReply>;

export const grossQuestions: GrossQuestion[] = ['registered', 'bankAccount', 'returnsOnTime', 'paidOnTime'];
