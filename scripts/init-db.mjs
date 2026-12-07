import fs from 'fs';
import path from 'path';
import { Client } from 'pg';

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvFile(path.join(process.cwd(), '.env.local'));
loadEnvFile(path.join(process.cwd(), '.env'));

async function main() {
  const schemaPath = path.join(process.cwd(), 'scripts', 'schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  const modes =
    (process.env.PGSSLMODE || 'prefer').toLowerCase() === 'disable'
      ? [false]
      : [{ rejectUnauthorized: false }, false];

  let client = null;
  let lastError = null;
  for (const ssl of modes) {
    const candidate = new Client({
      host: process.env.PGHOST || '127.0.0.1',
      port: Number(process.env.PGPORT || 5432),
      database: process.env.PGDATABASE,
      user: process.env.PGUSER,
      password: process.env.PGPASSWORD,
      ssl,
      connectionTimeoutMillis: 8000,
    });
    try {
      await candidate.connect();
      client = candidate;
      break;
    } catch (err) {
      lastError = err;
      await candidate.end().catch(() => {});
    }
  }

  if (!client) {
    console.error('Failed to connect to PostgreSQL:', lastError?.message || lastError);
    process.exit(1);
  }

  try {
    await client.query(schemaSql);
    const res = await client.query(
      "SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename"
    );
    console.log('PostgreSQL schema initialized successfully!');
    console.log(
      'Tables:',
      res.rows.map((r) => r.tablename).join(', ')
    );
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
