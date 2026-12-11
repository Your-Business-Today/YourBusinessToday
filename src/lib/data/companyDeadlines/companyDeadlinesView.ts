import type { CompanyDeadline } from './companyDeadline';

/** The deadlines as the page and the connector show them: when the dates were read, and why not when they could not be. */
export type CompanyDeadlinesView = { deadlines: CompanyDeadline[]; readAt: string | null; notice: string };
