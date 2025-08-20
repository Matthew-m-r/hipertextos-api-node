import { Entity, VCode } from '@prisma/client';
export interface CreateEntityRequest {
    entityType: string;
    name: string;
    cQuantity: number;
    pDate: Date;
    country?: string;
    address?: string;
    phone?: string;
    email?: string;
}
export interface UpdateEntityRequest {
    entityType?: string;
    name?: string;
    cQuantity?: number;
    pDate?: Date;
    country?: string;
    address?: string;
    phone?: string;
    email?: string;
}
export interface CreateVCodeRequest {
    code: string;
    iQuantity?: number;
    device?: string;
    entityId: number;
}
export interface UpdateVCodeRequest {
    code?: string;
    iQuantity?: number;
    device?: string;
    entityId?: number;
}
export interface EntityWithVCodes extends Entity {
    vCodes: VCode[];
}
export interface VCodeWithEntity extends VCode {
    entity: Entity;
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}
export interface VerificationResult {
    vCode: VCode | null;
    isValid: boolean;
    remainingUses: number;
    message: string;
}
export declare class ApiError extends Error {
    statusCode: number;
    code?: string | undefined;
    constructor(message: string, statusCode?: number, code?: string | undefined);
}
//# sourceMappingURL=api.d.ts.map