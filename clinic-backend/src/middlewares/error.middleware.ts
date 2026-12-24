import { ErrorRequestHandler } from "express";


export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    // Delegate to default Express handler if headers were already sent
    if (res.headersSent) {
        return next(err);
    }

    // Duplicate email
    if (err.code === '23505'){
        res.status(409).json({
            message: 'Customer email already exists'
        })
    }

    // Invalid UUID
    if (err.code === '22P02') {
        res.status(400).json({
            message: 'Invalid customer ID'
        });
        return;
    }

    // Log full error details internally
    console.error(`[Error] ${req.method} ${req.originalUrl}:`, err);

    res.status(500).json({
        message: 'Internal server error'
    });
}