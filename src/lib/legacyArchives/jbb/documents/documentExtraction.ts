import { keptDateOf } from '../variations/variationReadings';
import { DocumentWords, ExtractionStatus } from './documentWords';

/** What the portal read off one revision's sheet: the summary line, and the dimensions, notes and shapes it found. */
export type DocumentExtraction = {
	summary: string;
	scaleText: string;
	markupsNote: string;
	dimensions: ExtractedDimension[];
	notes: ExtractedNote[];
	shapes: ExtractedShape[];
};

export type ExtractedDimension = { key: string; figure: string; axis: string; from: string; to: string; page: string };
export type ExtractedNote = { key: string; at: string; text: string };
export type ExtractedShape = { key: string; width: string; height: string; perimeter: string; area: string; kind: string; centre: string };

type ExtractionRows = { extractions: Record<string, string>[]; dimensions: Record<string, string>[]; callouts: Record<string, string>[]; shapes: Record<string, string>[] };

const wholeNumber = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 });
const twoPlaces = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const millimetresInMetre = 1000;

/** The latest finished extraction of a revision with the rows it wrote; none when the portal never finished reading it. */
export function documentExtractionOf(revisionId: string, rows: ExtractionRows): DocumentExtraction | null {
	const finished = rows.extractions
		.filter((fields) => fields.DrawingRevisionId === revisionId && fields.Status === ExtractionStatus.succeeded)
		.sort((first, second) => (second.CompletedAt ?? '').localeCompare(first.CompletedAt ?? ''));
	const [extraction] = finished;
	if (extraction === undefined) return null;
	const extractionId = extraction.DrawingExtractionId ?? '';
	const ownRowsOf = (table: Record<string, string>[]) => table.filter((fields) => fields.DrawingExtractionId === extractionId);
	return {
		summary: summaryOf(extraction),
		scaleText: (extraction.Scale ?? '').trim() || DocumentWords.blank,
		markupsNote: (extraction.MarkupsNote ?? '').trim(),
		dimensions: ownRowsOf(rows.dimensions).map(dimensionOf).sort((first, second) => second.value - first.value).map(({ dimension }) => dimension),
		notes: ownRowsOf(rows.callouts).map(noteOf),
		shapes: ownRowsOf(rows.shapes).map(shapeOf)
	};
}

function summaryOf(fields: Record<string, string>): string {
	const count = (value: string | undefined) => value || '0';
	const markups = fields.MarkupCount ? `${fields.MarkupCount} Revu markup(s)` : 'no Revu markups';
	return [
		`Extracted ${keptDateOf(fields.CompletedAt ?? '')}`,
		`${count(fields.PageCount)} page(s)`,
		`${count(fields.DimensionCount)} dimension(s)`,
		`${count(fields.CalloutCount)} note(s)`,
		`${count(fields.ShapeCount)} shape(s)`,
		markups
	].join(' · ');
}

function dimensionOf(fields: Record<string, string>): { value: number; dimension: ExtractedDimension } {
	const value = Number(fields.ValueMm ?? 0);
	return {
		value,
		dimension: {
			key: fields.DrawingDimensionId ?? '',
			figure: wholeNumber.format(value),
			axis: fields.Axis ?? '',
			from: pointOf(fields.FromX, fields.FromY),
			to: pointOf(fields.ToX, fields.ToY),
			page: fields.Page ?? ''
		}
	};
}

function noteOf(fields: Record<string, string>): ExtractedNote {
	return { key: fields.DrawingCalloutId ?? '', at: pointOf(fields.X, fields.Y), text: fields.Text ?? '' };
}

function shapeOf(fields: Record<string, string>): ExtractedShape {
	return {
		key: fields.DrawingShapeId ?? '',
		width: wholeNumber.format(Number(fields.WidthMm ?? 0)),
		height: wholeNumber.format(Number(fields.HeightMm ?? 0)),
		perimeter: twoPlaces.format(Number(fields.PerimeterMm ?? 0) / millimetresInMetre),
		area: twoPlaces.format(Number(fields.AreaSqM ?? 0)),
		kind: shapeKindOf(fields),
		centre: pointOf(fields.CentreX, fields.CentreY)
	};
}

function shapeKindOf(fields: Record<string, string>): string {
	if (fields.IsRectangle === DocumentWords.keptTrue) return 'Rectangle';
	const points = `${fields.PointCount ?? ''}-point`;
	return fields.HasCurves === DocumentWords.keptTrue ? `${points}, curved` : points;
}

function pointOf(x: string | undefined, y: string | undefined): string {
	return `${wholeNumber.format(Number(x ?? 0))}, ${wholeNumber.format(Number(y ?? 0))}`;
}
