import express, { application } from "express"
import swaggerUi from 'swagger-ui-express'
import pool from './config/db'

import swaggerDocument from '../swagger.json'

const app = express()

app.use(express.json())

// Heatlh check
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.status(200).json({
            status: 'OK',
            database: 'Connected'
        });
    } catch (error) {
        res.status(503).json({
            status: 'Unavailable',
            database: 'Disconnected'
        });
    }
})



app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

export default app;