import { Entity, VCode } from '@prisma/client';

// API Request/Response Types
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

// Extended types with relationships
export interface EntityWithVCodes extends Entity {
  vCodes: VCode[];
}

export interface VCodeWithEntity extends VCode {
  entity: Entity;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Verification result type
export interface VerificationResult {
  vCode: VCode | null;
  isValid: boolean;
  remainingUses: number;
  message: string;
}

// Error types
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
