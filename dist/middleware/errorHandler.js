"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = exports.errorHandler = void 0;
const api_1 = require("../types/api");
const config_1 = require("../config/config");
const errorHandler = (err, req, res, next) => {
    let statusCode = 500;
    let message = 'Internal Server Error';
    let code;
    // Handle known API errors
    if (err instanceof api_1.ApiError) {
        statusCode = err.statusCode;
        message = err.message;
        code = err.code;
    }
    // Handle Prisma errors
    if (err.name === 'PrismaClientKnownRequestError') {
        statusCode = 400;
        message = 'Database operation failed';
        code = 'DATABASE_ERROR';
    }
    // Handle validation errors
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = 'Validation failed';
        code = 'VALIDATION_ERROR';
    }
    const response = {
        success: false,
        error: message,
        ...(code && { message: code })
    };
    // Log error in development
    if (config_1.isDevelopment) {
        console.error('Error:', {
            message: err.message,
            stack: err.stack,
            url: req.url,
            method: req.method,
            body: req.body,
            params: req.params,
            query: req.query
        });
    }
    res.status(statusCode).json(response);
};
exports.errorHandler = errorHandler;
const notFoundHandler = (req, res) => {
    const response = {
        success: false,
        error: `Route ${req.method} ${req.path} not found`,
        message: 'NOT_FOUND'
    };
    res.status(404).json(response);
};
exports.notFoundHandler = notFoundHandler;
//# sourceMappingURL=errorHandler.js.map