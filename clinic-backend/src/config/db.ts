import {Pool} from 'pg'

const pool = new Pool({
    connectionTimeoutMillis: 5000
});

pool.on('error', (error: Error) => {
    console.error('Database error: ', error.message);
})

export default pool;