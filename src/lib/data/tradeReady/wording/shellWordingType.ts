export type ToolKey = 'refundCheck' | 'checklist' | 'expenses' | 'grossStatus' | 'makingTaxDigital' | 'invoice' | 'statements' | 'setUp' | 'keyDates' | 'whoToCall' | 'account';

export type ShellWording = {
	sectionsLabel: string;
	tools: Record<ToolKey, string>;
	pageTitle: string;
	pageDescription: string;
	sourceLine: (checkedOn: string) => string;
	sourcesLine: (checkedOn: string, taxYear: string) => string;
	stillToVerify: string;
	guidanceOnly: (region: string, checkedOn: string) => string;
	region: string;
	languageLabel: string;
	translationNote: string | null;
};
