"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.codeValidation = exports.idValidation = exports.updateVCodeValidation = exports.createVCodeValidation = exports.updateEntityValidation = exports.createEntityValidation = exports.handleValidationErrors = void 0;
const express_validator_1 = require("express-validator");
// Validation result handler
const handleValidationErrors = (req, res, next) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        const response = {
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
exports.handleValidationErrors = handleValidationErrors;
// Entity validation rules
exports.createEntityValidation = [
    (0, express_validator_1.body)('entityType')
        .isString()
        .isLength({ min: 1, max: 20 })
        .withMessage('Entity type must be between 1 and 20 characters'),
    (0, express_validator_1.body)('name')
        .isString()
        .isLength({ min: 1, max: 30 })
        .withMessage('Name must be between 1 and 30 characters'),
    (0, express_validator_1.body)('cQuantity')
        .isInt({ min: 0 })
        .withMessage('CQuantity must be a non-negative integer'),
    (0, express_validator_1.body)('pDate')
        .isISO8601()
        .toDate()
        .withMessage('PDate must be a valid date'),
    (0, express_validator_1.body)('country')
        .optional()
        .isString()
        .isLength({ max: 15 })
        .withMessage('Country must be max 15 characters'),
    (0, express_validator_1.body)('address')
        .optional()
        .isString()
        .isLength({ max: 30 })
        .withMessage('Address must be max 30 characters'),
    (0, express_validator_1.body)('phone')
        .optional()
        .isString()
        .isLength({ max: 15 })
        .withMessage('Phone must be max 15 characters'),
    (0, express_validator_1.body)('email')
        .optional()
        .isEmail()
        .isLength({ max: 50 })
        .withMessage('Email must be a valid email and max 50 characters'),
];
exports.updateEntityValidation = [
    (0, express_validator_1.param)('id')
        .isInt({ min: 1 })
        .withMessage('ID must be a positive integer'),
    (0, express_validator_1.body)('entityType')
        .optional()
        .isString()
        .isLength({ min: 1, max: 20 })
        .withMessage('Entity type must be between 1 and 20 characters'),
    (0, express_validator_1.body)('name')
        .optional()
        .isString()
        .isLength({ min: 1, max: 30 })
        .withMessage('Name must be between 1 and 30 characters'),
    (0, express_validator_1.body)('cQuantity')
        .optional()
        .isInt({ min: 0 })
        .withMessage('CQuantity must be a non-negative integer'),
    (0, express_validator_1.body)('pDate')
        .optional()
        .isISO8601()
        .toDate()
        .withMessage('PDate must be a valid date'),
    (0, express_validator_1.body)('country')
        .optional()
        .isString()
        .isLength({ max: 15 })
        .withMessage('Country must be max 15 characters'),
    (0, express_validator_1.body)('address')
        .optional()
        .isString()
        .isLength({ max: 30 })
        .withMessage('Address must be max 30 characters'),
    (0, express_validator_1.body)('phone')
        .optional()
        .isString()
        .isLength({ max: 15 })
        .withMessage('Phone must be max 15 characters'),
    (0, express_validator_1.body)('email')
        .optional()
        .isEmail()
        .isLength({ max: 50 })
        .withMessage('Email must be a valid email and max 50 characters'),
];
// VCode validation rules
exports.createVCodeValidation = [
    (0, express_validator_1.body)('code')
        .isString()
        .isLength({ min: 1 })
        .withMessage('Code must be a non-empty string'),
    (0, express_validator_1.body)('iQuantity')
        .optional()
        .isInt({ min: 0, max: 10 })
        .withMessage('IQuantity must be between 0 and 10'),
    (0, express_validator_1.body)('device')
        .optional()
        .isString()
        .isLength({ max: 50 })
        .withMessage('Device must be max 50 characters'),
    (0, express_validator_1.body)('entityId')
        .isInt({ min: 1 })
        .withMessage('EntityId must be a positive integer'),
];
exports.updateVCodeValidation = [
    (0, express_validator_1.param)('id')
        .isInt({ min: 1 })
        .withMessage('ID must be a positive integer'),
    (0, express_validator_1.body)('code')
        .optional()
        .isString()
        .isLength({ min: 1 })
        .withMessage('Code must be a non-empty string'),
    (0, express_validator_1.body)('iQuantity')
        .optional()
        .isInt({ min: 0, max: 10 })
        .withMessage('IQuantity must be between 0 and 10'),
    (0, express_validator_1.body)('device')
        .optional()
        .isString()
        .isLength({ max: 50 })
        .withMessage('Device must be max 50 characters'),
    (0, express_validator_1.body)('entityId')
        .optional()
        .isInt({ min: 1 })
        .withMessage('EntityId must be a positive integer'),
];
// Parameter validation
exports.idValidation = [
    (0, express_validator_1.param)('id')
        .isInt({ min: 1 })
        .withMessage('ID must be a positive integer'),
];
exports.codeValidation = [
    (0, express_validator_1.param)('code')
        .isString()
        .isLength({ min: 1 })
        .withMessage('Code must be a non-empty string'),
];
//# sourceMappingURL=validation.js.map