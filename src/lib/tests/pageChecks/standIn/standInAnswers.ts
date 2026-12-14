import { madeUpViewer } from './madeUpViewer';
import { rowsAsked } from './rowsAsked';
import type { MadeUpData } from './madeUpData';

/** What the stand-in answers one request with, and the table or function it was asked for and does not hold. */
export type StandInAnswer = { status: number; body: unknown; headers: Record<string, string>; notMadeUp: string | null };

const tablesAddress = '/rest/v1/';
const functionsAddress = '/rest/v1/rpc/';
const viewerAddress = '/auth/v1/user';
const storedObjectsAddress = '/storage/v1/object/';
const textType = { 'content-type': 'text/plain; charset=utf-8' };
const oneRowOnly = 'vnd.pgrst.object';
const ok = 200;
const notAcceptable = 406;
const noRowsBody = { code: 'PGRST116', message: 'The result contains 0 rows', details: null, hint: null };
const readingMethods = new Set(['GET', 'HEAD']);

export type StandInRequest = { method: string; address: URL; accept: string };

/** A write is answered as done and changes nothing: the pages are only read. */
export function standInAnswerTo(request: StandInRequest, madeUp: MadeUpData): StandInAnswer {
	const { pathname } = request.address;
	if (pathname.startsWith(viewerAddress)) return answered(madeUpViewer);
	if (pathname.startsWith(functionsAddress)) return functionAnswer(pathname, madeUp);
	if (pathname.startsWith(storedObjectsAddress)) return storedTextAnswer(pathname, madeUp);
	if (pathname.startsWith(tablesAddress) && readingMethods.has(request.method)) return tableAnswer(request, madeUp);
	return answered([]);
}

function answered(body: unknown, notMadeUp: string | null = null): StandInAnswer {
	return { status: ok, body, headers: {}, notMadeUp };
}

function functionAnswer(pathname: string, madeUp: MadeUpData): StandInAnswer {
	const name = pathname.slice(functionsAddress.length);
	const isMadeUp = name in madeUp.functions;
	return answered(madeUp.functions[name] ?? null, isMadeUp ? null : `the function ${name}`);
}

function storedTextAnswer(pathname: string, madeUp: MadeUpData): StandInAnswer {
	const objectPath = decodeURIComponent(pathname.slice(storedObjectsAddress.length)).replace(/^(authenticated|public)\//, '');
	const text = madeUp.storedTexts?.[objectPath];
	if (text === undefined) return answered([], `the stored file ${objectPath}`);
	return { status: ok, body: text, headers: textType, notMadeUp: null };
}

function tableAnswer(request: StandInRequest, madeUp: MadeUpData): StandInAnswer {
	const { pathname, searchParams } = request.address;
	const table = pathname.slice(tablesAddress.length);
	const held = madeUp.tables[table];
	const rows = rowsAsked(held ?? [], searchParams);
	const notMadeUp = held === undefined ? `the table ${table}` : null;
	const headers = { 'content-range': `${rangeOf(rows.length)}/${rows.length}` };
	if (!request.accept.includes(oneRowOnly)) return { status: ok, body: rows, headers, notMadeUp };
	if (rows.length === 0) return { status: notAcceptable, body: noRowsBody, headers, notMadeUp };
	return { status: ok, body: rows[0], headers, notMadeUp };
}

function rangeOf(rowCount: number): string {
	return rowCount === 0 ? '*' : `0-${rowCount - 1}`;
}
