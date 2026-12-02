import { defineConfig } from 'drizzle-kit';

const url = process.env.DATABASE_URL?.trim() || process.env.TURSO_DATABASE_URL?.trim();
const authToken = process.env.DATABASE_AUTH_TOKEN?.trim() || process.env.TURSO_AUTH_TOKEN?.trim();

if (!url) throw new Error('DATABASE_URL (or TURSO_DATABASE_URL) is not set');

console.log(`[drizzle] Target database: ${url}`);

export default defineConfig({
	schema: './src/lib/server/db/schema.ts',
	dialect: 'turso',
	dbCredentials: {
		url,
		...(authToken ? { authToken } : {})
	},
	verbose: true,
	strict: true
});
