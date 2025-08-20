import { Request, Response, NextFunction } from 'express';
export declare class EntityController {
    private entityService;
    constructor();
    getAllEntities: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getEntityById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getEntityWithVCodes: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    createEntity: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    updateEntity: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    deleteEntity: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=entityController.d.ts.map