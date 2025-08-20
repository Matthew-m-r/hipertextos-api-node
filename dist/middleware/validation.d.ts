import { Request, Response, NextFunction } from 'express';
import { ValidationChain } from 'express-validator';
export declare const handleValidationErrors: (req: Request, res: Response, next: NextFunction) => void;
export declare const createEntityValidation: ValidationChain[];
export declare const updateEntityValidation: ValidationChain[];
export declare const createVCodeValidation: ValidationChain[];
export declare const updateVCodeValidation: ValidationChain[];
export declare const idValidation: ValidationChain[];
export declare const codeValidation: ValidationChain[];
//# sourceMappingURL=validation.d.ts.map