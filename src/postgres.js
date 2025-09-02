// PostgreSQL stress test: launches multiple clients with slow queries.
import pg from 'pg';

const CLIENT_COUNT = parseInt(process.env.CLIENT_COUNT || '30', 10);
const QUERY_DELAY = parseInt(process.env.QUERY_DELAY || '10000', 10);

const DB_CONFIG = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'secret',
    database: process.env.DB_DATABASE || 'stress',
};

// Run a client that connects and executes a slow query
const runClient = async (id) => {
    const client = new pg.Client(DB_CONFIG);
    try {
        await client.connect();
        console.log(`🧠 Client ${id} connected`);
        await client.query(`SELECT pg_sleep(${QUERY_DELAY / 1000})`);
        console.log(`✅ Client ${id} finished`);
    } catch (err) {
        console.error(`❌ Client ${id} error:`, err.message);
    } finally {
        await client.end();
    }
};

// Launch all clients and wait for completion
const postgres = async () => {
    const promises = [];
    for (let i = 1; i <= CLIENT_COUNT; i++) {
        promises.push(runClient(i));
        await new Promise(res => setTimeout(res, 100)); // 100ms between clients
    }
    await Promise.all(promises);
    console.log('🏁 All clients finished');
};

postgres();
