import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema';
import {
	DATABASE_URL,
	DATABASE_AUTH_TOKEN,
	TURSO_DATABASE_URL,
	TURSO_AUTH_TOKEN
} from '$app/env/private';

const toLibsqlUrl = (url: string) => (/^[a-z][a-z\d+.-]*:/i.test(url) ? url : `file:${url}`);

const sources = [
	{ url: DATABASE_URL, authToken: DATABASE_AUTH_TOKEN },
	{ url: TURSO_DATABASE_URL, authToken: TURSO_AUTH_TOKEN }
].flatMap(({ url, authToken }) => (url ? [{ url: toLibsqlUrl(url), authToken }] : []));

// Serverless deployments have no persistent/writable local disk, so a file DB can't work there:
// skip any `file:` URL (e.g. a leftover DATABASE_URL) in favour of a remote one.
const source = (process.env.VERCEL && sources.find((s) => !s.url.startsWith('file:'))) || sources[0];

if (!source) throw new Error('DATABASE_URL (or TURSO_DATABASE_URL) is not set');

if (process.env.VERCEL && source.url.startsWith('file:')) {
	throw new Error(
		'The database URL points to a local file database, which is unavailable on Vercel. ' +
			'Set DATABASE_URL to a remote libSQL URL (e.g. libsql://<db>.turso.io), ' +
			'or provide TURSO_DATABASE_URL and TURSO_AUTH_TOKEN for the Production environment.'
	);
}

const client = createClient({
	url: source.url,
	...(source.authToken ? { authToken: source.authToken } : {})
});

export const db = drizzle(client, { schema });
