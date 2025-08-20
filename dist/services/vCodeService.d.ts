import { CreateVCodeRequest, UpdateVCodeRequest, VCodeWithEntity, VerificationResult } from '../types/api';
import { VCode } from '@prisma/client';
export declare class VCodeService {
    private entityService;
    constructor();
    getAllVCodes(): Promise<VCode[]>;
    getVCodeById(id: number): Promise<VCode | null>;
    getVCodeWithEntity(id: number): Promise<VCodeWithEntity | null>;
    /**
     * Core verification logic - matches the C# implementation
     * Increments usage counter and invalidates after 3 uses
     */
    verifyCode(code: string): Promise<VerificationResult>;
    getVCodesByEntity(entityId: number): Promise<VCode[]>;
    createVCode(data: CreateVCodeRequest): Promise<VCode>;
    updateVCode(id: number, data: UpdateVCodeRequest): Promise<VCode>;
    deleteVCode(id: number): Promise<void>;
    vCodeExists(id: number): Promise<boolean>;
}
//# sourceMappingURL=vCodeService.d.ts.map