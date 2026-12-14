const Characters = { quote: '"', comma: ',', carriageReturn: '\r', lineFeed: '\n', byteOrderMark: '﻿' } as const;

type Reading = { records: string[][]; record: string[]; field: string; isQuoted: boolean; hasField: boolean };

/**
 * The records of a CSV as the export writes it (RFC 4180): fields split by commas, a field holding a comma, a quote or a
 * line break wrapped in quotes with its quotes doubled, records ending at CRLF or LF. Every value is kept as its text.
 */
export function csvRecords(text: string): string[][] {
	const reading: Reading = { records: [], record: [], field: '', isQuoted: false, hasField: false };
	const body = text.startsWith(Characters.byteOrderMark) ? text.slice(1) : text;
	for (let place = 0; place < body.length; place += 1) {
		place = readCharacter(reading, body, place);
	}
	endRecordIfBegun(reading);
	return reading.records;
}

function readCharacter(reading: Reading, body: string, place: number): number {
	const character = body[place];
	if (reading.isQuoted) return readQuotedCharacter(reading, body, place);
	if (character === Characters.quote) return beginQuote(reading, place);
	if (character === Characters.comma) return endField(reading, place);
	if (character === Characters.carriageReturn) return place;
	if (character === Characters.lineFeed) return endRecord(reading, place);
	reading.field += character;
	reading.hasField = true;
	return place;
}

function readQuotedCharacter(reading: Reading, body: string, place: number): number {
	const character = body[place];
	const isDoubledQuote = character === Characters.quote && body[place + 1] === Characters.quote;
	if (isDoubledQuote) {
		reading.field += Characters.quote;
		return place + 1;
	}
	if (character === Characters.quote) {
		reading.isQuoted = false;
		return place;
	}
	reading.field += character;
	return place;
}

function beginQuote(reading: Reading, place: number): number {
	reading.isQuoted = true;
	reading.hasField = true;
	return place;
}

function endField(reading: Reading, place: number): number {
	reading.record.push(reading.field);
	reading.field = '';
	reading.hasField = true;
	return place;
}

function endRecord(reading: Reading, place: number): number {
	reading.record.push(reading.field);
	reading.records.push(reading.record);
	reading.record = [];
	reading.field = '';
	reading.hasField = false;
	return place;
}

function endRecordIfBegun(reading: Reading): void {
	const { record, hasField } = reading;
	if (!hasField && record.length === 0) return;
	endRecord(reading, 0);
}
