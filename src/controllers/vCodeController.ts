import { Request, Response, NextFunction } from 'express';
import { VCodeService } from '../services/vCodeService';
import { CreateVCodeRequest, UpdateVCodeRequest, ApiResponse, ApiError, VerificationResult } from '../types/api';
import { VCode } from '@prisma/client';

export class VCodeController {
  private vCodeService: VCodeService;

  constructor() {
    this.vCodeService = new VCodeService();
  }

  // GET /api/vcodes
  public getAllVCodes = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const vCodes = await this.vCodeService.getAllVCodes();
      
      const response: ApiResponse<VCode[]> = {
        success: true,
        data: vCodes
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };

  // GET /api/vcodes/:id
  public getVCodeById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10);
      const vCode = await this.vCodeService.getVCodeById(id);
      
      if (!vCode) {
        throw new ApiError('Verification code not found', 404, 'VCODE_NOT_FOUND');
      }

      const response: ApiResponse<VCode> = {
        success: true,
        data: vCode
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /api/vcodes/verify/:code
   * Core verification endpoint - matches C# GetVCode(string code) logic
   * Increments usage counter and returns verification result
   */
  public verifyCode = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const code = req.params.code;
      const result = await this.vCodeService.verifyCode(code);
      
      if (!result.isValid) {
        // Return the verification codes that were found but invalid
        // This matches the C# behavior where null is returned for invalid codes
        const response: ApiResponse<VCode[] | null> = {
          success: false,
          data: result.vCode ? [result.vCode] : null,
          message: result.message
        };
        
        res.status(400).json(response);
        return;
      }

      // Return successful verification with updated code
      const response: ApiResponse<VCode[]> = {
        success: true,
        data: result.vCode ? [result.vCode] : [],
        message: result.message
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };

  // GET /api/vcodes/entity/:entityId
  public getVCodesByEntity = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const entityId = parseInt(req.params.entityId, 10);
      const vCodes = await this.vCodeService.getVCodesByEntity(entityId);
      
      const response: ApiResponse<VCode[]> = {
        success: true,
        data: vCodes
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };

  // POST /api/vcodes
  public createVCode = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const vCodeData: CreateVCodeRequest = req.body;
      const vCode = await this.vCodeService.createVCode(vCodeData);

      const response: ApiResponse<VCode> = {
        success: true,
        data: vCode,
        message: 'Verification code created successfully'
      };
      
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  };

  // PUT /api/vcodes/:id
  public updateVCode = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10);
      const updateData: UpdateVCodeRequest = req.body;
      
      const vCode = await this.vCodeService.updateVCode(id, updateData);

      const response: ApiResponse<VCode> = {
        success: true,
        data: vCode,
        message: 'Verification code updated successfully'
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };

  // DELETE /api/vcodes/:id (commented out in C# version, but implementing for completeness)
  public deleteVCode = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10);
      await this.vCodeService.deleteVCode(id);

      const response: ApiResponse<null> = {
        success: true,
        message: 'Verification code deleted successfully'
      };
      
      res.json(response);
    } catch (error) {
      next(error);
    }
  };
}
