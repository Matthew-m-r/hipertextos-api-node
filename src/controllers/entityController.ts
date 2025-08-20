import { Request, Response, NextFunction } from 'express';
import { EntityService } from '../services/entityService';
import { CreateEntityRequest, UpdateEntityRequest, ApiResponse, ApiError } from '../types/api';
import { Entity } from '@prisma/client';

export class EntityController {
  private entityService: EntityService;

  constructor() {
    this.entityService = new EntityService();
  }

  // GET /api/entities
  public getAllEntities = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const entities = await this.entityService.getAllEntities();
      
      const response: ApiResponse<Entity[]> = {
        success: true,
        data: entities
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };

  // GET /api/entities/:id
  public getEntityById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10);
      const entity = await this.entityService.getEntityById(id);
      
      if (!entity) {
        throw new ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
      }

      const response: ApiResponse<Entity> = {
        success: true,
        data: entity
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };

  // GET /api/entities/:id/vcodes
  public getEntityWithVCodes = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10);
      const entity = await this.entityService.getEntityWithVCodes(id);
      
      if (!entity) {
        throw new ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
      }

      const response: ApiResponse<any> = {
        success: true,
        data: entity
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };

  // POST /api/entities
  public createEntity = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const entityData: CreateEntityRequest = req.body;
      const entity = await this.entityService.createEntity(entityData);

      const response: ApiResponse<Entity> = {
        success: true,
        data: entity,
        message: 'Entity created successfully'
      };
      
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  };

  // PUT /api/entities/:id
  public updateEntity = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10);
      const updateData: UpdateEntityRequest = req.body;
      
      const entity = await this.entityService.updateEntity(id, updateData);

      const response: ApiResponse<Entity> = {
        success: true,
        data: entity,
        message: 'Entity updated successfully'
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };

  // DELETE /api/entities/:id (commented out in C# version, but implementing for completeness)
  public deleteEntity = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10);
      await this.entityService.deleteEntity(id);

      const response: ApiResponse<null> = {
        success: true,
        message: 'Entity deleted successfully'
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };
}
