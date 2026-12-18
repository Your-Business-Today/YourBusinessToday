import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

export function sourceFilesUnder(folder: string): string[] {
	return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
		const path = join(folder, entry.name);
		if (entry.isDirectory()) return sourceFilesUnder(path);
		return [relative('.', path)];
	});
}
