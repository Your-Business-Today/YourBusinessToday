import { text } from '@sveltejs/kit';
import { securityTextOn } from '$lib/data/trustAndSecurity/securityText';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => text(securityTextOn(new Date()));
