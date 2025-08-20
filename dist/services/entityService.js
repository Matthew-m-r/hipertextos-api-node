"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityService = void 0;
const database_1 = require("../config/database");
const api_1 = require("../types/api");
class EntityService {
    async getAllEntities() {
        try {
            return await database_1.prisma.entity.findMany({
                orderBy: {
                    createdAt: 'desc'
                }
            });
        }
        catch (error) {
            throw new api_1.ApiError('Failed to fetch entities', 500, 'DATABASE_ERROR');
        }
    }
    async getEntityById(id) {
        try {
            return await database_1.prisma.entity.findUnique({
                where: { id }
            });
        }
        catch (error) {
            throw new api_1.ApiError('Failed to fetch entity', 500, 'DATABASE_ERROR');
        }
    }
    async getEntityWithVCodes(id) {
        try {
            return await database_1.prisma.entity.findUnique({
                where: { id },
                include: {
                    vCodes: {
                        orderBy: {
                            createdAt: 'desc'
                        }
                    }
                }
            });
        }
        catch (error) {
            throw new api_1.ApiError('Failed to fetch entity with verification codes', 500, 'DATABASE_ERROR');
        }
    }
    async createEntity(data) {
        try {
            return await database_1.prisma.entity.create({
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
        }
        catch (error) {
            if (error instanceof Error && error.message.includes('Unique constraint')) {
                throw new api_1.ApiError('Entity with this name already exists', 409, 'DUPLICATE_ENTITY');
            }
            throw new api_1.ApiError('Failed to create entity', 500, 'DATABASE_ERROR');
        }
    }
    async updateEntity(id, data) {
        try {
            const existingEntity = await this.getEntityById(id);
            if (!existingEntity) {
                throw new api_1.ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
            }
            return await database_1.prisma.entity.update({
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
        }
        catch (error) {
            if (error instanceof api_1.ApiError) {
                throw error;
            }
            throw new api_1.ApiError('Failed to update entity', 500, 'DATABASE_ERROR');
        }
    }
    async deleteEntity(id) {
        try {
            const existingEntity = await this.getEntityById(id);
            if (!existingEntity) {
                throw new api_1.ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
            }
            await database_1.prisma.entity.delete({
                where: { id }
            });
        }
        catch (error) {
            if (error instanceof api_1.ApiError) {
                throw error;
            }
            throw new api_1.ApiError('Failed to delete entity', 500, 'DATABASE_ERROR');
        }
    }
    async entityExists(id) {
        try {
            const count = await database_1.prisma.entity.count({
                where: { id }
            });
            return count > 0;
        }
        catch (error) {
            return false;
        }
    }
}
exports.EntityService = EntityService;
//# sourceMappingURL=entityService.js.map