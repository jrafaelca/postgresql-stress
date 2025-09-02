# PostgreSQL Stress Test

A simple tool to stress test PostgreSQL connections. Useful for benchmarking and demonstrating connection saturation in PostgreSQL, and for comparing native PostgreSQL vs. PgBouncer connection pooling.

## What does it do?
This project launches multiple concurrent clients that execute slow queries (`pg_sleep`) against a PostgreSQL database. You can run the test directly against PostgreSQL or through PgBouncer to compare both scenarios.

## Requirements
- Docker and Docker Compose
- Node.js >= 18

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/postgresql-stress.git
   cd postgresql-stress
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Quick Start
1. Start the database and PgBouncer with Docker Compose:
   ```bash
   docker-compose up -d
   ```
2. Configure environment variables in a `.env` file (optional, defaults are provided):
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_DATABASE=stress
   DB_USERNAME=postgres
   DB_PASSWORD=secret
   CLIENT_COUNT=30
   QUERY_DELAY=10000
   ```

## Running the Stress Test

### Scenario 1: Native PostgreSQL
Run the script that connects directly to PostgreSQL:
```bash
npm run native
```
Or manually:
```bash
node src/main.js
```
Make sure `DB_PORT=5432` and `DB_HOST=localhost` (or your PostgreSQL host).

### Scenario 2: PgBouncer
Run the script that connects through PgBouncer:
```bash
npm run pgbouncer
```
Or manually:
```bash
node src/main-pgbouncer.js
```
Set `DB_PORT=6432` and `DB_HOST=localhost` (or your PgBouncer host).

## Customization
You can adjust the number of clients and the query delay by changing the `CLIENT_COUNT` and `QUERY_DELAY` variables in your `.env` file.

## Notes
- The script prints the status of each client and any connection errors to the console.
- Ideal for labs, demos, and benchmarking PostgreSQL and PgBouncer under load.

---

**Author:** Jose Carrizales
