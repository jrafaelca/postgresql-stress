# PostgreSQL Stress Test

A simple tool to stress test PostgreSQL connections. Useful for benchmarking and demonstrating connection saturation in PostgreSQL before introducing poolers like PgBouncer.

## What does it do?
This project launches multiple concurrent clients that execute slow queries (`pg_sleep`) against a PostgreSQL database. This allows you to observe how connections are saturated under load.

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
1. Start the database with Docker Compose:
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
3. Run the stress test:
   ```bash
   npm start
   ```

## Customization
You can adjust the number of clients and the query delay by changing the `CLIENT_COUNT` and `QUERY_DELAY` variables in your `.env` file.

## Notes
- The script prints the status of each client and any connection errors to the console.
- This branch does not include PgBouncer. It is focused on native PostgreSQL connection handling.
- Ideal for labs, demos, and benchmarking PostgreSQL under load.

---

**Author:** Jose Carrizales
