"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vCodeRoutes = void 0;
const express_1 = require("express");
const vCodeController_1 = require("../controllers/vCodeController");
const validation_1 = require("../middleware/validation");
const express_validator_1 = require("express-validator");
const router = (0, express_1.Router)();
exports.vCodeRoutes = router;
const vCodeController = new vCodeController_1.VCodeController();
// GET /api/vcodes - Get all verification codes
router.get('/', vCodeController.getAllVCodes);
// GET /api/vcodes/verify/:code - Verify code (matches C# GET with code parameter)
// This is the core verification endpoint that increments usage counter
router.get('/verify/:code', validation_1.codeValidation, validation_1.handleValidationErrors, vCodeController.verifyCode);
// GET /api/vcodes/entity/:entityId - Get verification codes for specific entity
router.get('/entity/:entityId', [(0, express_validator_1.param)('entityId').isInt({ min: 1 }).withMessage('EntityId must be a positive integer')], validation_1.handleValidationErrors, vCodeController.getVCodesByEntity);
// GET /api/vcodes/:id - Get specific verification code by ID
router.get('/:id', validation_1.idValidation, validation_1.handleValidationErrors, vCodeController.getVCodeById);
// POST /api/vcodes - Create new verification code
router.post('/', validation_1.createVCodeValidation, validation_1.handleValidationErrors, vCodeController.createVCode);
// PUT /api/vcodes/:id - Update verification code
router.put('/:id', validation_1.updateVCodeValidation, validation_1.handleValidationErrors, vCodeController.updateVCode);
// DELETE /api/vcodes/:id - Delete verification code (optional - was commented in C# version)
router.delete('/:id', validation_1.idValidation, validation_1.handleValidationErrors, vCodeController.deleteVCode);
//# sourceMappingURL=vCodeRoutes.js.map