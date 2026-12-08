# PostgreSQL Setup Guide — Nutri Elan Foods

The application's `pg` relational driver (`src/lib/postgres.ts`) and Vercel encrypted environment variables (`PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`, `PGSSLMODE`) are already configured for **`nutr79910_nutrielan`**.

Live connectivity tests confirmed that **`168.119.64.101`** is online, but **external inbound TCP port `5432` is currently blocked by the server firewall**, so the app automatically operates in safe fallback mode until port `5432` is reachable.

---

## Option A — Initialize All 8 Tables Immediately via pgAdmin (Web UI)

You can create and seed all 8 PostgreSQL tables right now without opening port `5432`:

1. Log into **`https://pgadmin.roiclients.co.in/`** with database **`nutr79910_nutrielan`**.
2. Right-click **`nutr79910_nutrielan`** → click **Query Tool**.
3. Copy the entire contents of **`scripts/pgadmin-setup-and-seed.sql`** and click **Execute (F5)**.
4. All 8 tables (`products`, `orders`, `order_items`, `reviews`, `inquiries`, `coupons`, `store_settings`, `customers`) will be created and populated cleanly with official Nutri Elan Foods data.

---

## Option B — Allow Live Vercel Deployment to Connect to `168.119.64.101:5432`

Ask your server administrator on **`168.119.64.101`** to apply these 3 standard PostgreSQL steps:

1. **`postgresql.conf`:** Set `listen_addresses = '*'`
2. **`pg_hba.conf`:** Add:
   ```conf
   hostssl nutr79910_nutrielan nutr79910_nutrielan 0.0.0.0/0 scram-sha-256
   host    nutr79910_nutrielan nutr79910_nutrielan 0.0.0.0/0 scram-sha-256
   ```
3. **Firewall / CSF (`csf.conf` or `ufw`):** Allow inbound TCP port **`5432`**, then restart PostgreSQL (`systemctl restart postgresql`).

Once open, run `npm run db:init` locally (or simply visit any page on `https://nutri-elan.vercel.app`) and the app will automatically switch to live PostgreSQL storage with zero redeployment needed.

---

## Option C — Host Directly on `nutrielan.roiclients.co.in` (No External Port Needed)

If deploying Node.js directly on the same server (`nutrielan.roiclients.co.in`):

```bash
export PGHOST=127.0.0.1
export PGPORT=5432
export PGDATABASE=nutr79910_nutrielan
export PGUSER=nutr79910_nutrielan
export PGPASSWORD="<your-db-password>"
export PGSSLMODE=disable

npm install
npm run db:init
npm run build
npm start
```
