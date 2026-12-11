import type { CompanyDeadline } from './companyDeadline';
import type { TaxRegistrations } from './taxRegistrations';

/** The deadlines as the page and the connector show them: when the Companies House dates were read, why not when they could not be, and what the company is registered for. */
export type CompanyDeadlinesView = { deadlines: CompanyDeadline[]; readAt: string | null; notice: string; registrations: TaxRegistrations };
