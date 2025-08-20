import { CreateEntityRequest, UpdateEntityRequest, EntityWithVCodes } from '../types/api';
import { Entity } from '@prisma/client';
export declare class EntityService {
    getAllEntities(): Promise<Entity[]>;
    getEntityById(id: number): Promise<Entity | null>;
    getEntityWithVCodes(id: number): Promise<EntityWithVCodes | null>;
    createEntity(data: CreateEntityRequest): Promise<Entity>;
    updateEntity(id: number, data: UpdateEntityRequest): Promise<Entity>;
    deleteEntity(id: number): Promise<void>;
    entityExists(id: number): Promise<boolean>;
}
//# sourceMappingURL=entityService.d.ts.map