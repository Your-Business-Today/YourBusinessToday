type KeptObject = Record<string, unknown>;

/** The items a JSON column of the report kept, as objects; none when the column is blank or unreadable. */
export function keptItemsOf(json: string | undefined): KeptObject[] {
	const parsed = parsedOf(json);
	if (!Array.isArray(parsed)) return [];
	return parsed.filter((item): item is KeptObject => typeof item === 'object' && item !== null);
}

/** The object a JSON column of the report kept; none when the column is blank or unreadable. */
export function keptObjectOf(json: string | undefined): KeptObject | null {
	const parsed = parsedOf(json);
	if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return null;
	return parsed as KeptObject;
}

/** The strings a JSON column of the report kept, such as the ids it selected. */
export function keptStringsOf(json: string | undefined): string[] {
	const parsed = parsedOf(json);
	if (!Array.isArray(parsed)) return [];
	return parsed.filter((item): item is string => typeof item === 'string');
}

/** One property of a kept object, read in the portal's camel case or its own Pascal case. */
export function propertyOf(item: KeptObject, name: string): unknown {
	const pascal = name.charAt(0).toUpperCase() + name.slice(1);
	return item[name] ?? item[pascal];
}

/** A property as text; '' when it is not text. */
export function textOf(item: KeptObject, name: string): string {
	const value = propertyOf(item, name);
	return typeof value === 'string' ? value : '';
}

/** A property as a list of text; none when it is not one. */
export function textsOf(item: KeptObject, name: string): string[] {
	const value = propertyOf(item, name);
	if (!Array.isArray(value)) return [];
	return value.filter((entry): entry is string => typeof entry === 'string');
}

function parsedOf(json: string | undefined): unknown {
	if (json === undefined || json.trim() === '') return null;
	try {
		return JSON.parse(json);
	} catch {
		return null;
	}
}
