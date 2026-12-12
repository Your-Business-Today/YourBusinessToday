import { createJiti } from 'jiti';

/** Runs the TypeScript check with the site's $lib alias, so it reads the agreements and rules the site's tests read. */
const jiti = createJiti(import.meta.url, {
	alias: { $lib: new URL('../../src/lib', import.meta.url).pathname }
});

await jiti.import('./checkPages.ts');
