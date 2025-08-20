import { prisma } from '../config/database';
import { CreateVCodeRequest, UpdateVCodeRequest, VCodeWithEntity, ApiError, VerificationResult } from '../types/api';
import { VCode } from '@prisma/client';
import { EntityService } from './entityService';

export class VCodeService {
  private entityService: EntityService;

  constructor() {
    this.entityService = new EntityService();
  }

  async getAllVCodes(): Promise<VCode[]> {
    try {
      return await prisma.vCode.findMany({
        orderBy: {
          createdAt: 'desc'
        }
      });
    } catch (error) {
      throw new ApiError('Failed to fetch verification codes', 500, 'DATABASE_ERROR');
    }
  }

  async getVCodeById(id: number): Promise<VCode | null> {
    try {
      return await prisma.vCode.findUnique({
        where: { id }
      });
    } catch (error) {
      throw new ApiError('Failed to fetch verification code', 500, 'DATABASE_ERROR');
    }
  }

  async getVCodeWithEntity(id: number): Promise<VCodeWithEntity | null> {
    try {
      return await prisma.vCode.findUnique({
        where: { id },
        include: {
          entity: true
        }
      });
    } catch (error) {
      throw new ApiError('Failed to fetch verification code with entity', 500, 'DATABASE_ERROR');
    }
  }

  /**
   * Core verification logic - matches the C# implementation
   * Increments usage counter and invalidates after 3 uses
   */
  async verifyCode(code: string): Promise<VerificationResult> {
    try {
      // Find the verification code
      const vCode = await prisma.vCode.findFirst({
        where: { code }
      });

      if (!vCode) {
        return {
          vCode: null,
          isValid: false,
          remainingUses: 0,
          message: 'Verification code not found'
        };
      }

      // Check if code is still valid (less than 3 uses)
      if (vCode.iQuantity >= 3) {
        return {
          vCode,
          isValid: false,
          remainingUses: 0,
          message: 'Verification code has exceeded maximum uses'
        };
      }

      // Increment usage counter
      const updatedVCode = await prisma.vCode.update({
        where: { id: vCode.id },
        data: {
          iQuantity: vCode.iQuantity + 1
        }
      });

      const remainingUses = Math.max(0, 3 - updatedVCode.iQuantity);

      return {
        vCode: updatedVCode,
        isValid: true,
        remainingUses,
        message: remainingUses > 0 
          ? `Verification successful. ${remainingUses} uses remaining.`
          : 'Verification successful. This code has reached its maximum uses.'
      };

    } catch (error) {
      throw new ApiError('Failed to verify code', 500, 'DATABASE_ERROR');
    }
  }

  async getVCodesByEntity(entityId: number): Promise<VCode[]> {
    try {
      return await prisma.vCode.findMany({
        where: { entityId },
        orderBy: {
          createdAt: 'desc'
        }
      });
    } catch (error) {
      throw new ApiError('Failed to fetch verification codes for entity', 500, 'DATABASE_ERROR');
    }
  }

  async createVCode(data: CreateVCodeRequest): Promise<VCode> {
    try {
      // Validate that the entity exists
      const entityExists = await this.entityService.entityExists(data.entityId);
      if (!entityExists) {
        throw new ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
      }

      return await prisma.vCode.create({
        data: {
          code: data.code,
          iQuantity: data.iQuantity || 0,
          device: data.device,
          entityId: data.entityId,
        }
      });
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      if (error instanceof Error && error.message.includes('Unique constraint')) {
        throw new ApiError('Verification code already exists', 409, 'DUPLICATE_CODE');
      }
      throw new ApiError('Failed to create verification code', 500, 'DATABASE_ERROR');
    }
  }

  async updateVCode(id: number, data: UpdateVCodeRequest): Promise<VCode> {
    try {
      const existingVCode = await this.getVCodeById(id);
      if (!existingVCode) {
        throw new ApiError('Verification code not found', 404, 'VCODE_NOT_FOUND');
      }

      // If entityId is being updated, validate it exists
      if (data.entityId !== undefined && data.entityId !== existingVCode.entityId) {
        const entityExists = await this.entityService.entityExists(data.entityId);
        if (!entityExists) {
          throw new ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
        }
      }

      return await prisma.vCode.update({
        where: { id },
        data: {
          ...(data.code !== undefined && { code: data.code }),
          ...(data.iQuantity !== undefined && { iQuantity: data.iQuantity }),
          ...(data.device !== undefined && { device: data.device }),
          ...(data.entityId !== undefined && { entityId: data.entityId }),
        }
      });
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to update verification code', 500, 'DATABASE_ERROR');
    }
  }

  async deleteVCode(id: number): Promise<void> {
    try {
      const existingVCode = await this.getVCodeById(id);
      if (!existingVCode) {
        throw new ApiError('Verification code not found', 404, 'VCODE_NOT_FOUND');
      }

      await prisma.vCode.delete({
        where: { id }
      });
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to delete verification code', 500, 'DATABASE_ERROR');
    }
  }

  async vCodeExists(id: number): Promise<boolean> {
    try {
      const count = await prisma.vCode.count({
        where: { id }
      });
      return count > 0;
    } catch (error) {
      return false;
    }
  }
}
