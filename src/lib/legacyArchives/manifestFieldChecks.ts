import { LegacyArchiveLimits, sha256Pattern } from './legacyArchiveLimits';
import { isWholeNumberWithin } from '$lib/data/fieldChecks';
import type { ManifestPiece } from './legacyArchiveManifest';

const { largestPieceByteCount } = LegacyArchiveLimits;

const folderSeparator = '/';

/** A record as JSON gives it, or null when what was sent is not one. */
export function asRecord(value: unknown): Record<string, unknown> | null {
	const isRecord = typeof value === 'object' && value !== null && !Array.isArray(value);
	if (!isRecord) return null;
	return value as Record<string, unknown>;
}

/** Text of a length the column holds, kept exactly as given; null when it is not. */
export function textWithin(value: unknown, shortest: number, longest: number): string | null {
	if (typeof value !== 'string') return null;
	const isFitting = value.length >= shortest && value.length <= longest;
	if (!isFitting) return null;
	return value;
}

/** A name that is one step of a path, never a folder of its own; null when it is not. */
export function nameWithin(value: unknown, longest: number): string | null {
	const name = textWithin(value, 1, longest);
	if (name === null || name.includes(folderSeparator)) return null;
	return name;
}

/** The size and fingerprint of a piece, or the sentence refusing them by the piece's place in the export. */
export function checkPieceFingerprint(raw: Record<string, unknown>, exportPath: string): ManifestPiece | string {
	const { byteCount, sha256 } = raw;
	if (!isWholeNumberWithin(byteCount, 0, largestPieceByteCount)) {
		return `${exportPath}: byteCount must be a whole number of bytes from 0 up to ${largestPieceByteCount}`;
	}
	const isChecksum = typeof sha256 === 'string' && sha256Pattern.test(sha256);
	if (!isChecksum) return `${exportPath}: sha256 must be 64 lower-case hexadecimal characters`;
	return { byteCount, sha256: sha256 as string };
}

/** The first value that appears twice, or null when each appears once. */
export function firstRepeated(values: string[]): string | null {
	const seen = new Set<string>();
	for (const value of values) {
		if (seen.has(value)) return value;
		seen.add(value);
	}
	return null;
}
