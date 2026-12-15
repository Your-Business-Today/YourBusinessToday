/** The services whose bills are read into the services register (Jeremy, 14 Dec 2026); migration 0465 holds the same keys. */
export const serviceKeys = ['azure', 'anthropic', 'twilio', 'vapi', 'elevenlabs', 'github', 'supabase', 'vercel', 'resend', 'google', 'teamviewer', 'hiscox'] as const;
export type ServiceKey = (typeof serviceKeys)[number];

/** A service on the register: what it is called there, and the words its supplier's name carries on a bill. */
export type RegisterService = { key: ServiceKey; title: string; supplierWords: string[] };

export const registerServices: RegisterService[] = [
	{ key: 'azure', title: 'Microsoft Azure', supplierWords: ['azure', 'microsoft'] },
	{ key: 'anthropic', title: 'Anthropic (Claude)', supplierWords: ['anthropic'] },
	{ key: 'twilio', title: 'Twilio', supplierWords: ['twilio'] },
	{ key: 'vapi', title: 'Vapi', supplierWords: ['vapi'] },
	{ key: 'elevenlabs', title: 'ElevenLabs', supplierWords: ['elevenlabs', 'eleven labs'] },
	{ key: 'github', title: 'GitHub', supplierWords: ['github'] },
	{ key: 'supabase', title: 'Supabase', supplierWords: ['supabase'] },
	{ key: 'vercel', title: 'Vercel', supplierWords: ['vercel'] },
	{ key: 'resend', title: 'Resend', supplierWords: ['resend'] },
	{ key: 'google', title: 'Google', supplierWords: ['google'] },
	{ key: 'teamviewer', title: 'TeamViewer', supplierWords: ['teamviewer'] },
	{ key: 'hiscox', title: 'Hiscox', supplierWords: ['hiscox'] }
];

export function isServiceKey(candidate: string): candidate is ServiceKey {
	return (serviceKeys as readonly string[]).includes(candidate);
}

/** The service whose supplier the name on a bill is, or null when it names none of them. */
export function serviceOfSupplier(supplierName: string): RegisterService | null {
	const name = supplierName.toLowerCase();
	return registerServices.find((service) => service.supplierWords.some((word) => name.includes(word))) ?? null;
}

export const serviceTitles = Object.fromEntries(registerServices.map((service) => [service.key, service.title])) as Record<ServiceKey, string>;
