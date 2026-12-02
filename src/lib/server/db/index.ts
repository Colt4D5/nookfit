import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema';
import {
	DATABASE_URL,
	DATABASE_AUTH_TOKEN,
	TURSO_DATABASE_URL,
	TURSO_AUTH_TOKEN
} from '$app/env/private';

const url = DATABASE_URL ?? TURSO_DATABASE_URL;
const authToken = DATABASE_AUTH_TOKEN ?? TURSO_AUTH_TOKEN;

if (!url) throw new Error('DATABASE_URL (or TURSO_DATABASE_URL) is not set');

const libsqlUrl = /^[a-z][a-z\d+.-]*:/i.test(url) ? url : `file:${url}`;

// Serverless deployments have no persistent/writable local disk, so a file DB can't work there.
if (process.env.VERCEL && libsqlUrl.startsWith('file:')) {
	throw new Error(
		'The database URL points to a local file database, which is unavailable on Vercel. ' +
			'Remove DATABASE_URL or set it to a remote libSQL URL (e.g. libsql://<db>.turso.io), ' +
			'or provide TURSO_DATABASE_URL and TURSO_AUTH_TOKEN.'
	);
}

const client = createClient({
	url: libsqlUrl,
	...(authToken ? { authToken } : {})
});

export const db = drizzle(client, { schema });
