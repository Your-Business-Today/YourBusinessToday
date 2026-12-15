import catalogue from './jbbFormCatalogue.json';

/** One column of a register question, as the form's own definition named it. */
export type FormColumn = { key: string; label: string };

/** One question of a form as the portal asked it; an answer the portal withheld from its readers is marked so. */
export type FormQuestion = { key: string; label: string; kind: string; isWithheld?: boolean; columns?: FormColumn[] };

/** One of the portal's forms: its address, its title, where its files were kept and the questions it asked in order. */
export type FormDefinition = { slug: string; title: string; store: string; questions: FormQuestion[] };

/** The stores whose files the portal opened only to the office readers of that store, and the archive does not open. */
export const restrictedFileStores = ['RightToWork', 'PayrollStarters'];

const forms: FormDefinition[] = catalogue;

/** The form a submission came in on, by its address; none when the portal's forms never had it. */
export function formOf(slug: string): FormDefinition | null {
	return forms.find((form) => form.slug === slug) ?? null;
}

/** The form's title, its address when the portal's forms never had it. */
export function formTitleOf(slug: string): string {
	return formOf(slug)?.title ?? slug;
}
