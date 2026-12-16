/** The export's tables the document pages read, by the names the portal's export gave them. */
export const DocumentTables = {
	documents: 'Drawings',
	revisions: 'DrawingRevisions',
	folders: 'DrawingFolders',
	extractions: 'DrawingExtractions',
	dimensions: 'DrawingDimensions',
	callouts: 'DrawingCallouts',
	shapes: 'DrawingShapes'
} as const;
