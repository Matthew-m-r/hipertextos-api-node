import { Request, Response, NextFunction } from 'express';
export declare class VCodeController {
    private vCodeService;
    constructor();
    getAllVCodes: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getVCodeById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    /**
     * GET /api/vcodes/verify/:code
     * Core verification endpoint - matches C# GetVCode(string code) logic
     * Increments usage counter and returns verification result
     */
    verifyCode: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getVCodesByEntity: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    createVCode: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    updateVCode: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    deleteVCode: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=vCodeController.d.ts.map