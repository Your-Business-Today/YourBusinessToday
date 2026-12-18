import { adminAgreement } from './admin';
import { adminPhoneLinesAgreement } from './adminPhoneLines';
import { adminCompanyMailAgreement } from './adminCompanyMail';
import { adminDdbAgreement, adminDdbTranscriptAgreement } from './adminDdb';
import type { PageAgreement } from './pageAgreement';

/** The administrator's pages: the admin page, the phone lines, the company mail and the DDB transcripts. */
export const adminAgreements: PageAgreement[] = [adminAgreement, adminPhoneLinesAgreement, adminCompanyMailAgreement, adminDdbAgreement, adminDdbTranscriptAgreement];
