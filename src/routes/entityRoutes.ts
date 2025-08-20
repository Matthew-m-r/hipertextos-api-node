import { Router } from 'express';
import { EntityController } from '../controllers/entityController';
import {
  createEntityValidation,
  updateEntityValidation,
  idValidation,
  handleValidationErrors
} from '../middleware/validation';

const router = Router();
const entityController = new EntityController();

// GET /api/entities - Get all entities
router.get('/', entityController.getAllEntities);

// GET /api/entities/:id - Get specific entity
router.get('/:id', 
  idValidation, 
  handleValidationErrors,
  entityController.getEntityById
);

// GET /api/entities/:id/vcodes - Get entity with verification codes
router.get('/:id/vcodes', 
  idValidation, 
  handleValidationErrors,
  entityController.getEntityWithVCodes
);

// POST /api/entities - Create new entity
router.post('/', 
  createEntityValidation, 
  handleValidationErrors,
  entityController.createEntity
);

// PUT /api/entities/:id - Update entity
router.put('/:id', 
  updateEntityValidation, 
  handleValidationErrors,
  entityController.updateEntity
);

// DELETE /api/entities/:id - Delete entity (optional - was commented in C# version)
router.delete('/:id', 
  idValidation, 
  handleValidationErrors,
  entityController.deleteEntity
);

export { router as entityRoutes };
