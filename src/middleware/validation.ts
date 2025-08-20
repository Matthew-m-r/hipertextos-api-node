import { Request, Response, NextFunction } from 'express';
import { body, param, validationResult, ValidationChain } from 'express-validator';
import { ApiResponse } from '../types/api';

// Validation result handler
export const handleValidationErrors = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Validation failed',
      message: errors.array().map(err => {
        const field = 'path' in err ? err.path : 'field';
        return `${field}: ${err.msg}`;
      }).join(', ')
    };
    res.status(400).json(response);
    return;
  }
  next();
};

// Entity validation rules
export const createEntityValidation: ValidationChain[] = [
  body('entityType')
    .isString()
    .isLength({ min: 1, max: 20 })
    .withMessage('Entity type must be between 1 and 20 characters'),
  body('name')
    .isString()
    .isLength({ min: 1, max: 30 })
    .withMessage('Name must be between 1 and 30 characters'),
  body('cQuantity')
    .isInt({ min: 0 })
    .withMessage('CQuantity must be a non-negative integer'),
  body('pDate')
    .isISO8601()
    .toDate()
    .withMessage('PDate must be a valid date'),
  body('country')
    .optional()
    .isString()
    .isLength({ max: 15 })
    .withMessage('Country must be max 15 characters'),
  body('address')
    .optional()
    .isString()
    .isLength({ max: 30 })
    .withMessage('Address must be max 30 characters'),
  body('phone')
    .optional()
    .isString()
    .isLength({ max: 15 })
    .withMessage('Phone must be max 15 characters'),
  body('email')
    .optional()
    .isEmail()
    .isLength({ max: 50 })
    .withMessage('Email must be a valid email and max 50 characters'),
];

export const updateEntityValidation: ValidationChain[] = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID must be a positive integer'),
  body('entityType')
    .optional()
    .isString()
    .isLength({ min: 1, max: 20 })
    .withMessage('Entity type must be between 1 and 20 characters'),
  body('name')
    .optional()
    .isString()
    .isLength({ min: 1, max: 30 })
    .withMessage('Name must be between 1 and 30 characters'),
  body('cQuantity')
    .optional()
    .isInt({ min: 0 })
    .withMessage('CQuantity must be a non-negative integer'),
  body('pDate')
    .optional()
    .isISO8601()
    .toDate()
    .withMessage('PDate must be a valid date'),
  body('country')
    .optional()
    .isString()
    .isLength({ max: 15 })
    .withMessage('Country must be max 15 characters'),
  body('address')
    .optional()
    .isString()
    .isLength({ max: 30 })
    .withMessage('Address must be max 30 characters'),
  body('phone')
    .optional()
    .isString()
    .isLength({ max: 15 })
    .withMessage('Phone must be max 15 characters'),
  body('email')
    .optional()
    .isEmail()
    .isLength({ max: 50 })
    .withMessage('Email must be a valid email and max 50 characters'),
];

// VCode validation rules
export const createVCodeValidation: ValidationChain[] = [
  body('code')
    .isString()
    .isLength({ min: 1 })
    .withMessage('Code must be a non-empty string'),
  body('iQuantity')
    .optional()
    .isInt({ min: 0, max: 10 })
    .withMessage('IQuantity must be between 0 and 10'),
  body('device')
    .optional()
    .isString()
    .isLength({ max: 50 })
    .withMessage('Device must be max 50 characters'),
  body('entityId')
    .isInt({ min: 1 })
    .withMessage('EntityId must be a positive integer'),
];

export const updateVCodeValidation: ValidationChain[] = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID must be a positive integer'),
  body('code')
    .optional()
    .isString()
    .isLength({ min: 1 })
    .withMessage('Code must be a non-empty string'),
  body('iQuantity')
    .optional()
    .isInt({ min: 0, max: 10 })
    .withMessage('IQuantity must be between 0 and 10'),
  body('device')
    .optional()
    .isString()
    .isLength({ max: 50 })
    .withMessage('Device must be max 50 characters'),
  body('entityId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('EntityId must be a positive integer'),
];

// Parameter validation
export const idValidation: ValidationChain[] = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID must be a positive integer'),
];

export const codeValidation: ValidationChain[] = [
  param('code')
    .isString()
    .isLength({ min: 1 })
    .withMessage('Code must be a non-empty string'),
];
