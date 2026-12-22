const sentEmailsEndpoint = 'https://api.resend.com/emails';
const emailsOnAPage = 100;

/** One email Resend sent for us, as its list gives it: message_id is the Message-ID it left with. */
export type SentEmail = { id: string; to: string[]; from: string; subject: string; created_at: string; message_id: string | null };

export type SentEmailPage = { data: SentEmail[]; has_more: boolean };

/** One page of the emails sent, the newest first, from the one after the id given. Only a full access key may read it. */
export async function readSentEmailPage(fullAccessKey: string, afterId: string | null): Promise<SentEmailPage> {
	const after = afterId === null ? '' : `&after=${encodeURIComponent(afterId)}`;
	const response = await fetch(`${sentEmailsEndpoint}?limit=${emailsOnAPage}${after}`, { headers: { authorization: `Bearer ${fullAccessKey}` } });
	if (!response.ok) throw new Error(`Resend answered ${response.status} for the emails sent`);
	return (await response.json()) as SentEmailPage;
}
