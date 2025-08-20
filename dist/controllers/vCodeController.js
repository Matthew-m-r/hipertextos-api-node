"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VCodeController = void 0;
const vCodeService_1 = require("../services/vCodeService");
const api_1 = require("../types/api");
class VCodeController {
    constructor() {
        // GET /api/vcodes
        this.getAllVCodes = async (req, res, next) => {
            try {
                const vCodes = await this.vCodeService.getAllVCodes();
                const response = {
                    success: true,
                    data: vCodes
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // GET /api/vcodes/:id
        this.getVCodeById = async (req, res, next) => {
            try {
                const id = parseInt(req.params.id, 10);
                const vCode = await this.vCodeService.getVCodeById(id);
                if (!vCode) {
                    throw new api_1.ApiError('Verification code not found', 404, 'VCODE_NOT_FOUND');
                }
                const response = {
                    success: true,
                    data: vCode
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        /**
         * GET /api/vcodes/verify/:code
         * Core verification endpoint - matches C# GetVCode(string code) logic
         * Increments usage counter and returns verification result
         */
        this.verifyCode = async (req, res, next) => {
            try {
                const code = req.params.code;
                const result = await this.vCodeService.verifyCode(code);
                if (!result.isValid) {
                    // Return the verification codes that were found but invalid
                    // This matches the C# behavior where null is returned for invalid codes
                    const response = {
                        success: false,
                        data: result.vCode ? [result.vCode] : null,
                        message: result.message
                    };
                    res.status(400).json(response);
                    return;
                }
                // Return successful verification with updated code
                const response = {
                    success: true,
                    data: result.vCode ? [result.vCode] : [],
                    message: result.message
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // GET /api/vcodes/entity/:entityId
        this.getVCodesByEntity = async (req, res, next) => {
            try {
                const entityId = parseInt(req.params.entityId, 10);
                const vCodes = await this.vCodeService.getVCodesByEntity(entityId);
                const response = {
                    success: true,
                    data: vCodes
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // POST /api/vcodes
        this.createVCode = async (req, res, next) => {
            try {
                const vCodeData = req.body;
                const vCode = await this.vCodeService.createVCode(vCodeData);
                const response = {
                    success: true,
                    data: vCode,
                    message: 'Verification code created successfully'
                };
                res.status(201).json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // PUT /api/vcodes/:id
        this.updateVCode = async (req, res, next) => {
            try {
                const id = parseInt(req.params.id, 10);
                const updateData = req.body;
                const vCode = await this.vCodeService.updateVCode(id, updateData);
                const response = {
                    success: true,
                    data: vCode,
                    message: 'Verification code updated successfully'
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        // DELETE /api/vcodes/:id (commented out in C# version, but implementing for completeness)
        this.deleteVCode = async (req, res, next) => {
            try {
                const id = parseInt(req.params.id, 10);
                await this.vCodeService.deleteVCode(id);
                const response = {
                    success: true,
                    message: 'Verification code deleted successfully'
                };
                res.json(response);
            }
            catch (error) {
                next(error);
            }
        };
        this.vCodeService = new vCodeService_1.VCodeService();
    }
}
exports.VCodeController = VCodeController;
//# sourceMappingURL=vCodeController.js.map