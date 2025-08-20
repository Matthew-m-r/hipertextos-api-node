"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityController = void 0;
const entityService_1 = require("../services/entityService");
const api_1 = require("../types/api");
class EntityController {
    constructor() {
        // GET /api/entities
        this.getAllEntities = async (req, res, next) => {
            try {
                const entities = await this.entityService.getAllEntities();
                const response = {
                    success: true,
                    data: entities
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // GET /api/entities/:id
        this.getEntityById = async (req, res, next) => {
            try {
                const id = parseInt(req.params.id, 10);
                const entity = await this.entityService.getEntityById(id);
                if (!entity) {
                    throw new api_1.ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
                }
                const response = {
                    success: true,
                    data: entity
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // GET /api/entities/:id/vcodes
        this.getEntityWithVCodes = async (req, res, next) => {
            try {
                const id = parseInt(req.params.id, 10);
                const entity = await this.entityService.getEntityWithVCodes(id);
                if (!entity) {
                    throw new api_1.ApiError('Entity not found', 404, 'ENTITY_NOT_FOUND');
                }
                const response = {
                    success: true,
                    data: entity
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // POST /api/entities
        this.createEntity = async (req, res, next) => {
            try {
                const entityData = req.body;
                const entity = await this.entityService.createEntity(entityData);
                const response = {
                    success: true,
                    data: entity,
                    message: 'Entity created successfully'
                };
                res.status(201).json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // PUT /api/entities/:id
        this.updateEntity = async (req, res, next) => {
            try {
                const id = parseInt(req.params.id, 10);
                const updateData = req.body;
                const entity = await this.entityService.updateEntity(id, updateData);
                const response = {
                    success: true,
                    data: entity,
                    message: 'Entity updated successfully'
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // DELETE /api/entities/:id (commented out in C# version, but implementing for completeness)
        this.deleteEntity = async (req, res, next) => {
            try {
                const id = parseInt(req.params.id, 10);
                await this.entityService.deleteEntity(id);
                const response = {
                    success: true,
                    message: 'Entity deleted successfully'
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        this.entityService = new entityService_1.EntityService();
    }
}
exports.EntityController = EntityController;
//# sourceMappingURL=entityController.js.map