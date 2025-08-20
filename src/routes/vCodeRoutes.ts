import { Router } from 'express';
import { VCodeController } from '../controllers/vCodeController';
import {
  createVCodeValidation,
  updateVCodeValidation,
  idValidation,
  codeValidation,
  handleValidationErrors
} from '../middleware/validation';
import { param } from 'express-validator';

const router = Router();
const vCodeController = new VCodeController();

// GET /api/vcodes - Get all verification codes
router.get('/', vCodeController.getAllVCodes);

// GET /api/vcodes/verify/:code - Verify code (matches C# GET with code parameter)
// This is the core verification endpoint that increments usage counter
router.get('/verify/:code', 
  codeValidation, 
  handleValidationErrors,
  vCodeController.verifyCode
);

// GET /api/vcodes/entity/:entityId - Get verification codes for specific entity
router.get('/entity/:entityId', 
  [param('entityId').isInt({ min: 1 }).withMessage('EntityId must be a positive integer')],
  handleValidationErrors,
  vCodeController.getVCodesByEntity
);

// GET /api/vcodes/:id - Get specific verification code by ID
router.get('/:id', 
  idValidation, 
  handleValidationErrors,
  vCodeController.getVCodeById
);

// POST /api/vcodes - Create new verification code
router.post('/', 
  createVCodeValidation, 
  handleValidationErrors,
  vCodeController.createVCode
);

// PUT /api/vcodes/:id - Update verification code
router.put('/:id', 
  updateVCodeValidation, 
  handleValidationErrors,
  vCodeController.updateVCode
);

// DELETE /api/vcodes/:id - Delete verification code (optional - was commented in C# version)
router.delete('/:id', 
  idValidation, 
  handleValidationErrors,
  vCodeController.deleteVCode
);

export { router as vCodeRoutes };
