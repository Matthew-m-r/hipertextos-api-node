"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.entityRoutes = void 0;
const express_1 = require("express");
const entityController_1 = require("../controllers/entityController");
const validation_1 = require("../middleware/validation");
const router = (0, express_1.Router)();
exports.entityRoutes = router;
const entityController = new entityController_1.EntityController();
// GET /api/entities - Get all entities
router.get('/', entityController.getAllEntities);
// GET /api/entities/:id - Get specific entity
router.get('/:id', validation_1.idValidation, validation_1.handleValidationErrors, entityController.getEntityById);
// GET /api/entities/:id/vcodes - Get entity with verification codes
router.get('/:id/vcodes', validation_1.idValidation, validation_1.handleValidationErrors, entityController.getEntityWithVCodes);
// POST /api/entities - Create new entity
router.post('/', validation_1.createEntityValidation, validation_1.handleValidationErrors, entityController.createEntity);
// PUT /api/entities/:id - Update entity
router.put('/:id', validation_1.updateEntityValidation, validation_1.handleValidationErrors, entityController.updateEntity);
// DELETE /api/entities/:id - Delete entity (optional - was commented in C# version)
router.delete('/:id', validation_1.idValidation, validation_1.handleValidationErrors, entityController.deleteEntity);
//# sourceMappingURL=entityRoutes.js.map