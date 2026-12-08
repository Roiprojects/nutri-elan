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
  const seedSqlPath = path.join(process.cwd(), 'scripts', 'pgadmin-setup-and-seed.sql');
  const schemaPath = fs.existsSync(seedSqlPath)
    ? seedSqlPath
    : path.join(process.cwd(), 'scripts', 'schema.sql');
  const fullSql = fs.readFileSync(schemaPath, 'utf8');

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
      connectionTimeoutMillis: 6000,
    });
    try {
      await candidate.connect();
      client = candidate;
      break;
    } catch (err) {
      lastError = err;
      await candidate.end().catch(() => {});
      if (/timeout|ETIMEDOUT|ECONNREFUSED|ENOTFOUND/i.test(err?.message || '')) {
        break;
      }
    }
  }

  if (!client) {
    console.error('\nFailed to connect to PostgreSQL:', lastError?.message || lastError);
    console.error(
      `Host tested: ${process.env.PGHOST || '127.0.0.1'}:${process.env.PGPORT || 5432} (DB: ${process.env.PGDATABASE})`
    );
    console.error(
      'Tip: Ensure TCP port 5432 is open in firewall/CSF, or paste scripts/pgadmin-setup-and-seed.sql directly into https://pgadmin.roiclients.co.in/.'
    );
    process.exit(1);
  }

  try {
    // Strip the final diagnostic SELECT for clean multi-statement execution
    const execSql = fullSql.split('-- Verify all 8 tables')[0];
    await client.query(execSql);

    const res = await client.query(
      "SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename"
    );
    console.log('\nPostgreSQL schema & initial seed initialized successfully!');
    for (const row of res.rows) {
      const cnt = await client.query(`SELECT COUNT(*)::int AS c FROM "${row.tablename}"`);
      console.log(`  - ${row.tablename}: ${cnt.rows[0].c} rows`);
    }
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
