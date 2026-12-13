import { describe, expect, it } from 'vitest';
import { csvRecords } from './csvRecords';

describe('csvRecords', () => {
	it('reads a header and rows, keeping every value as its text', () => {
		expect(csvRecords('Id,Title\r\n1,Kitchen\r\n2,0042.50\r\n')).toEqual([['Id', 'Title'], ['1', 'Kitchen'], ['2', '0042.50']]);
	});

	it('reads quoted fields holding commas, doubled quotes and line breaks', () => {
		const text = 'Id,Note\n1,"Smith, J"\n2,"He said ""yes"""\n3,"two\nlines"\n';
		expect(csvRecords(text)).toEqual([['Id', 'Note'], ['1', 'Smith, J'], ['2', 'He said "yes"'], ['3', 'two\nlines']]);
	});

	it('keeps empty fields, drops a byte order mark, and reads a last row with no line break', () => {
		expect(csvRecords('﻿A,B,C\n,,x\n"",y,')).toEqual([['A', 'B', 'C'], ['', '', 'x'], ['', 'y', '']]);
	});

	it('reads a header alone as a table with no rows', () => {
		expect(csvRecords('Id,Title\n')).toEqual([['Id', 'Title']]);
		expect(csvRecords('')).toEqual([]);
	});
});
