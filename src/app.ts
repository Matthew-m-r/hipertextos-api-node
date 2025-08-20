import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config, isDevelopment } from './config/config';
import { apiRoutes } from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import './config/database'; // Initialize database connection

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: config.corsOrigin,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
if (isDevelopment) {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Request ID middleware for tracing
app.use((req, res, next) => {
  req.headers['x-request-id'] = req.headers['x-request-id'] || 
    Math.random().toString(36).substring(2, 15);
  next();
});

// API routes
app.use(config.apiPrefix, apiRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Hipertextos Verification Codes API - Node.js TypeScript Implementation',
    version: '1.0.0',
    environment: config.nodeEnv,
    timestamp: new Date().toISOString(),
    api: `${req.protocol}://${req.get('host')}${config.apiPrefix}`
  });
});

// Handle 404 routes
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);

// Start server
const startServer = async (): Promise<void> => {
  try {
    app.listen(config.port, () => {
      console.log(`
🚀 Hipertextos API Server Started Successfully!
      
📍 Environment: ${config.nodeEnv}
🌐 Server URL: http://localhost:${config.port}
📋 API Endpoint: http://localhost:${config.port}${config.apiPrefix}
🏥 Health Check: http://localhost:${config.port}${config.apiPrefix}/health

🔗 Key Endpoints:
   • Entities: http://localhost:${config.port}${config.apiPrefix}/entities
   • VCodes: http://localhost:${config.port}${config.apiPrefix}/vcodes
   • Verify Code: http://localhost:${config.port}${config.apiPrefix}/vcodes/verify/{code}

📚 API Documentation: http://localhost:${config.port}${config.apiPrefix}

⚡ Ready to handle verification code requests!
      `);
    });
  } catch (error) {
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

export default app;
