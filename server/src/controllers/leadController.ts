import { Response, NextFunction } from 'express';
import { AuthenticatedRequest, ILeadQuery, LeadStatus, LeadSource, SortOrder, UserRole } from '../types';
import { LeadService } from '../services/leadService';
import { ApiResponse } from '../utils/ApiResponse';
import { convertLeadsToCSV } from '../utils/csvExport';

/**
 * Lead controller
 * Handles HTTP request/response logic for lead endpoints
 */
export class LeadController {
  /**
   * GET /api/leads
   * List all leads with filters, search, sort, and pagination
   */
  static async getLeads(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        ApiResponse.error(res, 'Unauthorized', 401);
        return;
      }

      const query: ILeadQuery = {
        status: req.query.status as LeadStatus | undefined,
        source: req.query.source as LeadSource | undefined,
        search: req.query.search as string | undefined,
        sort: (req.query.sort as SortOrder) || SortOrder.LATEST,
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
      };

      const { leads, pagination } = await LeadService.getLeads(
        query,
        req.user.id,
        req.user.role
      );

      ApiResponse.success(res, leads, 'Leads fetched successfully', 200, pagination);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/leads/:id
   * Get a single lead by ID
   */
  static async getLeadById(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        ApiResponse.error(res, 'Unauthorized', 401);
        return;
      }

      const lead = await LeadService.getLeadById(
        req.params.id,
        req.user.id,
        req.user.role
      );

      ApiResponse.success(res, lead, 'Lead fetched successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/leads
   * Create a new lead
   */
  static async createLead(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        ApiResponse.error(res, 'Unauthorized', 401);
        return;
      }

      const { name, email, status, source } = req.body;
      const lead = await LeadService.createLead(
        { name, email, status, source },
        req.user.id
      );

      ApiResponse.created(res, lead, 'Lead created successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/leads/:id
   * Update an existing lead
   */
  static async updateLead(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        ApiResponse.error(res, 'Unauthorized', 401);
        return;
      }

      const { name, email, status, source } = req.body;
      const lead = await LeadService.updateLead(
        req.params.id,
        { name, email, status, source },
        req.user.id,
        req.user.role
      );

      ApiResponse.success(res, lead, 'Lead updated successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/leads/:id
   * Delete a lead
   */
  static async deleteLead(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        ApiResponse.error(res, 'Unauthorized', 401);
        return;
      }

      await LeadService.deleteLead(
        req.params.id,
        req.user.id,
        req.user.role
      );

      ApiResponse.success(res, null, 'Lead deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/leads/export/csv
   * Export leads as CSV
   */
  static async exportCSV(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        ApiResponse.error(res, 'Unauthorized', 401);
        return;
      }

      const query: ILeadQuery = {
        status: req.query.status as LeadStatus | undefined,
        source: req.query.source as LeadSource | undefined,
        search: req.query.search as string | undefined,
        sort: (req.query.sort as SortOrder) || SortOrder.LATEST,
      };

      const leads = await LeadService.getLeadsForExport(
        query,
        req.user.id,
        req.user.role
      );

      const csv = convertLeadsToCSV(leads);

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=leads-export.csv');
      res.status(200).send(csv);
    } catch (error) {
      next(error);
    }
  }
}
