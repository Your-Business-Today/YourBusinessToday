import { clientsAgreement } from './clients';
import { leadsAgreement } from './leads';
import type { PageAgreement } from './pageAgreement';

/** Every page with an agreement. A page joins by adding its agreement here; the Sales pages came first. */
export const agreedPages: PageAgreement[] = [leadsAgreement, clientsAgreement];
