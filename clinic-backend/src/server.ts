import 'dotenv/config'
import app from './app'
import pool from './config/db'

const PORT = Number(process.env.PORT) || 3000;

async function startServer():Promise<void> {
    try {
        await pool.query('SELECT 1')

        console.log('PostgreSQL Connected Successfully')

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
            console.log(`Swagger: http://localhost:${PORT}/api-docs`)
        })
    } catch (error) {
        console.error('Startup failed: ', error)
        process.exit(1)
    }
}

startServer()