"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const config_1 = require("./config/config");
const routes_1 = require("./routes");
const errorHandler_1 = require("./middleware/errorHandler");
require("./config/database"); // Initialize database connection
const app = (0, express_1.default)();
// Security middleware
app.use((0, helmet_1.default)());
// CORS configuration
app.use((0, cors_1.default)({
    origin: config_1.config.corsOrigin,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));
// Body parsing middleware
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
// Logging middleware
if (config_1.isDevelopment) {
    app.use((0, morgan_1.default)('dev'));
}
else {
    app.use((0, morgan_1.default)('combined'));
}
// Request ID middleware for tracing
app.use((req, res, next) => {
    req.headers['x-request-id'] = req.headers['x-request-id'] ||
        Math.random().toString(36).substring(2, 15);
    next();
});
// API routes
app.use(config_1.config.apiPrefix, routes_1.apiRoutes);
// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Hipertextos Verification Codes API - Node.js TypeScript Implementation',
        version: '1.0.0',
        environment: config_1.config.nodeEnv,
        timestamp: new Date().toISOString(),
        api: `${req.protocol}://${req.get('host')}${config_1.config.apiPrefix}`
    });
});
// Handle 404 routes
app.use(errorHandler_1.notFoundHandler);
// Global error handler (must be last)
app.use(errorHandler_1.errorHandler);
// Start server
const startServer = async () => {
    try {
        app.listen(config_1.config.port, () => {
            console.log(`
🚀 Hipertextos API Server Started Successfully!
      
📍 Environment: ${config_1.config.nodeEnv}
🌐 Server URL: http://localhost:${config_1.config.port}
📋 API Endpoint: http://localhost:${config_1.config.port}${config_1.config.apiPrefix}
🏥 Health Check: http://localhost:${config_1.config.port}${config_1.config.apiPrefix}/health

🔗 Key Endpoints:
   • Entities: http://localhost:${config_1.config.port}${config_1.config.apiPrefix}/entities
   • VCodes: http://localhost:${config_1.config.port}${config_1.config.apiPrefix}/vcodes
   • Verify Code: http://localhost:${config_1.config.port}${config_1.config.apiPrefix}/vcodes/verify/{code}

📚 API Documentation: http://localhost:${config_1.config.port}${config_1.config.apiPrefix}

⚡ Ready to handle verification code requests!
      `);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};
// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});
// Start the server
if (require.main === module) {
    startServer();
}
exports.default = app;
//# sourceMappingURL=app.js.map