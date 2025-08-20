import { prisma } from '../config/database';
import { CreateEntityRequest, UpdateEntityRequest, EntityWithVCodes, ApiError } from '../types/api';
import { Entity } from '@prisma/client';

export class EntityService {
  async getAllEntities(): Promise<Entity[]> {
    try {
      return await prisma.entity.findMany({
        orderBy: {
          createdAt: 'desc'
        }
      });
    } catch (error) {
      throw new ApiError('Failed to fetch entities', 500, 'DATABASE_ERROR');
    }
  }

  async getEntityById(id: number): Promise<Entity | null> {
    try {
      return await prisma.entity.findUnique({
        where: { id }
      });
    } catch (error) {
      throw new ApiError('Failed to fetch entity', 500, 'DATABASE_ERROR');
    }
  }

  async getEntityWithVCodes(id: number): Promise<EntityWithVCodes | null> {
    try {
      return await prisma.entity.findUnique({
        where: { id },
        include: {
          vCodes: {
            orderBy: {
              createdAt: 'desc'
            }
          }
        }
      });
    } catch (error) {
      throw new ApiError('Failed to fetch entity with verification codes', 500, 'DATABASE_ERROR');
    }
  }

  async createEntity(data: CreateEntityRequest): Promise<Entity> {
    try {
      return await prisma.entity.create({
        data: {
          entityType: data.entityType,
          name: data.name,
          cQuantity: data.cQuantity,
          pDate: data.pDate,
          country: data.country,
          address: data.address,
          phone: data.phone,
          email: data.email,
        }
      });
    } catch (error) {
      if (error instanceof Error && error.message.includes('Unique constraint')) {
        throw new ApiError('Entity with this name already exists', 409, 'DUPLICATE_ENTITY');
      }
      throw new ApiError('Failed to create entity', 500, 'DATABASE_ERROR');
    }
  }

  async updateEntity(id: number, data: UpdateEntityRequest): Promise<Entity> {
    try {
      const existingEntity = await this.getEntityById(id);
      if (!existingEntity) {
        throw new ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
      }

      return await prisma.entity.update({
        where: { id },
        data: {
          ...(data.entityType !== undefined && { entityType: data.entityType }),
          ...(data.name !== undefined && { name: data.name }),
          ...(data.cQuantity !== undefined && { cQuantity: data.cQuantity }),
          ...(data.pDate !== undefined && { pDate: data.pDate }),
          ...(data.country !== undefined && { country: data.country }),
          ...(data.address !== undefined && { address: data.address }),
          ...(data.phone !== undefined && { phone: data.phone }),
          ...(data.email !== undefined && { email: data.email }),
        }
      });
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to update entity', 500, 'DATABASE_ERROR');
    }
  }

  async deleteEntity(id: number): Promise<void> {
    try {
      const existingEntity = await this.getEntityById(id);
      if (!existingEntity) {
        throw new ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
      }

      await prisma.entity.delete({
        where: { id }
      });
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Failed to delete entity', 500, 'DATABASE_ERROR');
    }
  }

  async entityExists(id: number): Promise<boolean> {
    try {
      const count = await prisma.entity.count({
        where: { id }
      });
      return count > 0;
    } catch (error) {
      return false;
    }
  }
}
