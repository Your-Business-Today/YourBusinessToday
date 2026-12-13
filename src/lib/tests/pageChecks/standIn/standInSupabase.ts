import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { once } from 'node:events';
import { nothingMadeUp, type MadeUpData } from './madeUpData';
import { standInAnswerTo, type StandInAnswer, type StandInRequest } from './standInAnswers';

/** A Supabase that holds only made-up data, on this machine alone, for the site under check to read. */
export type StandInSupabase = {
	address: string;
	show: (madeUp: MadeUpData) => void;
	askedForAndNotMadeUp: () => string[];
	close: () => Promise<void>;
};

/** Set when writing made-up data for a page: every request the site makes of the stand-in is printed as it is made. */
const { PAGE_CHECK_SHOWS_REQUESTS: showingRequests } = process.env;
const showsEachRequest = showingRequests !== undefined;
const thisMachineOnly = '127.0.0.1';
const anyFreePort = 0;
const preflight = 'OPTIONS';
const anyOrigin = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };

export async function startStandInSupabase(): Promise<StandInSupabase> {
	let madeUp = nothingMadeUp;
	const notMadeUp = new Set<string>();
	const server = createServer((request, response) => {
		const asked = requestOf(request);
		const answer = standInAnswerTo(asked, madeUp);
		if (showsEachRequest) printRequest(asked);
		if (answer.notMadeUp !== null) notMadeUp.add(answer.notMadeUp);
		send(response, answer, request.method !== preflight);
	});
	server.listen(anyFreePort, thisMachineOnly);
	await once(server, 'listening');
	const { port } = server.address() as AddressInfo;
	return {
		address: `http://${thisMachineOnly}:${port}`,
		show: (nextMadeUp) => {
			madeUp = nextMadeUp;
			notMadeUp.clear();
		},
		askedForAndNotMadeUp: () => [...notMadeUp].sort(),
		close: () => new Promise((resolve) => server.close(() => resolve()))
	};
}

function printRequest({ method, address }: StandInRequest): void {
	console.log(`The site asked: ${method} ${decodeURIComponent(`${address.pathname}${address.search}`)}`);
}

function requestOf(request: IncomingMessage): StandInRequest {
	const address = new URL(request.url ?? '/', `http://${thisMachineOnly}`);
	const { accept = '' } = request.headers;
	return { method: request.method ?? 'GET', address, accept };
}

function send(response: ServerResponse, answer: StandInAnswer, hasBody: boolean): void {
	response.writeHead(answer.status, { 'content-type': 'application/json', ...anyOrigin, ...answer.headers });
	const isText = answer.headers['content-type']?.startsWith('text/') === true;
	const body = isText ? String(answer.body) : JSON.stringify(answer.body);
	response.end(hasBody ? body : undefined);
}
