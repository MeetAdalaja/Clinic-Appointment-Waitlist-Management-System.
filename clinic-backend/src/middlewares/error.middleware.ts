import { ErrorRequestHandler } from "express";


export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    // Delegate to default Express handler if headers were already sent
    if (res.headersSent) {
        return next(err);
    }

    if (err.code === '23505'){
        res.status(409).json({
            message: 'Customer email already exists'
        })
    }

    // Log full error details internally
    console.error(`[Error] ${req.method} ${req.originalUrl}:`, err);

    res.status(500).json({
        message: 'Internal server error'
    });
}