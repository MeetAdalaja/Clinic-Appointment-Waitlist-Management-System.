import express, { application } from "express"
import swaggerUi from 'swagger-ui-express'
import pool from './config/db'

import swaggerDocument from '../swagger.json'
import { errorHandler } from "./middlewares/error.middleware"

import customerRoutes from './routes/customer.routes'
import practitionerRoutes from './routes/practitioner.routes'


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

app.use('/api/customers', customerRoutes)
app.use('/api/practitioners', practitionerRoutes)


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

app.use(errorHandler)



export default app;