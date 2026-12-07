const createdTablePattern = /create table if not exists public\.(\w+)/g;

/** The tables a migration's statements create, in the order it creates them. */
export function tablesCreatedIn(statements: string): string[] {
	return [...statements.matchAll(createdTablePattern)].map((match) => match[1]);
}

/** Every policy a migration's statements create on one table. */
export function policiesIn(statements: string, table: string): string[] {
	return statements.split('create policy').slice(1).filter((policy) => policy.includes(`on public.${table}\n`));
}
