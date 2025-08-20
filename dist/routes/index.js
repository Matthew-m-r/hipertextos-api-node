"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRoutes = void 0;
const express_1 = require("express");
const entityRoutes_1 = require("./entityRoutes");
const vCodeRoutes_1 = require("./vCodeRoutes");
const router = (0, express_1.Router)();
exports.apiRoutes = router;
// Mount route modules
router.use('/entities', entityRoutes_1.entityRoutes);
router.use('/vcodes', vCodeRoutes_1.vCodeRoutes);
// Health check endpoint
router.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Hipertextos API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});
// API info endpoint
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Hipertextos Verification Codes API - Node.js TypeScript Implementation',
        version: '1.0.0',
        endpoints: {
            entities: '/api/entities',
            vcodes: '/api/vcodes',
            health: '/api/health'
        },
        documentation: {
            entities: {
                'GET /api/entities': 'Get all entities',
                'GET /api/entities/:id': 'Get entity by ID',
                'GET /api/entities/:id/vcodes': 'Get entity with verification codes',
                'POST /api/entities': 'Create new entity',
                'PUT /api/entities/:id': 'Update entity',
                'DELETE /api/entities/:id': 'Delete entity'
            },
            vcodes: {
                'GET /api/vcodes': 'Get all verification codes',
                'GET /api/vcodes/:id': 'Get verification code by ID',
                'GET /api/vcodes/verify/:code': 'Verify code (increments usage counter)',
                'GET /api/vcodes/entity/:entityId': 'Get verification codes for entity',
                'POST /api/vcodes': 'Create new verification code',
                'PUT /api/vcodes/:id': 'Update verification code',
                'DELETE /api/vcodes/:id': 'Delete verification code'
            }
        }
    });
});
//# sourceMappingURL=index.js.map