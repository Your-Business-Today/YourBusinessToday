import type { SupabaseClient } from '@supabase/supabase-js';
import { formatBritishDate } from '$lib/data/britishDate';
import { trustAndSecurityPdfFileName } from '$lib/data/trustAndSecurity/trustAndSecurityPdfPath';
import { ukClockAt } from '$lib/data/ukClock';
import { attachmentResponse } from '$lib/server/clientDocuments/attachmentResponse';
import { readTrustAndSecurityPage } from '../readTrustAndSecurityPage';
import { drawTrustAndSecurityPdf } from './drawTrustAndSecurityPdf';

const pdfContentType = 'application/pdf';

/** The trust and security page as it stands today, as a one-page PDF to attach to a security questionnaire. */
export async function trustAndSecurityPdfDownload(supabase: SupabaseClient): Promise<Response> {
	const page = await readTrustAndSecurityPage(supabase);
	const today = ukClockAt(new Date()).date;
	const pdf = await drawTrustAndSecurityPdf(page, formatBritishDate(today));
	return attachmentResponse(pdf, trustAndSecurityPdfFileName, pdfContentType);
}
