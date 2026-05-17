import { FilterQuery } from 'mongoose';
import Lead from '../models/Lead';
import {
  ILead,
  ICreateLeadInput,
  IUpdateLeadInput,
  ILeadQuery,
  IPaginationMeta,
  SortOrder,
  UserRole,
} from '../types';
import { ApiError } from '../utils/ApiError';

/**
 * Lead management service
 * Contains all lead-related business logic
 */
export class LeadService {
  /**
   * Get all leads with filtering, searching, sorting, and pagination
   */
  static async getLeads(
    query: ILeadQuery,
    userId: string,
    userRole: UserRole
  ): Promise<{ leads: ILead[]; pagination: IPaginationMeta }> {
    const {
      status,
      source,
      search,
      sort = SortOrder.LATEST,
      page = 1,
      limit = 10,
    } = query;

    // Build filter query
    const filter: FilterQuery<ILead> = {};

    // Sales users can only see their own leads; admins see all
    if (userRole === UserRole.SALES_USER) {
      filter.createdBy = userId;
    }

    if (status) {
      filter.status = status;
    }

    if (source) {
      filter.source = source;
    }

    // Search by name or email (case-insensitive regex)
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    // Build sort query
    const sortQuery: Record<string, 1 | -1> = {
      createdAt: sort === SortOrder.OLDEST ? 1 : -1,
    };

    // Calculate pagination
    const currentPage = Math.max(1, page);
    const perPage = Math.min(Math.max(1, limit), 100); // Cap at 100
    const skip = (currentPage - 1) * perPage;

    // Execute queries in parallel for performance
    const [leads, totalRecords] = await Promise.all([
      Lead.find(filter)
        .sort(sortQuery)
        .skip(skip)
        .limit(perPage)
        .populate('createdBy', 'name email')
        .lean(),
      Lead.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalRecords / perPage);

    const pagination: IPaginationMeta = {
      currentPage,
      totalPages,
      totalRecords,
      limit: perPage,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1,
    };

    return { leads: leads as unknown as ILead[], pagination };
  }

  /**
   * Get a single lead by ID
   */
  static async getLeadById(
    leadId: string,
    userId: string,
    userRole: UserRole
  ): Promise<ILead> {
    const lead = await Lead.findById(leadId)
      .populate('createdBy', 'name email')
      .lean();

    if (!lead) {
      throw ApiError.notFound('Lead not found');
    }

    // Sales users can only view their own leads
    if (
      userRole === UserRole.SALES_USER &&
      lead.createdBy._id?.toString() !== userId
    ) {
      throw ApiError.forbidden('You can only view your own leads');
    }

    return lead as unknown as ILead;
  }

  /**
   * Create a new lead
   */
  static async createLead(
    input: ICreateLeadInput,
    userId: string
  ): Promise<ILead> {
    const lead = await Lead.create({
      ...input,
      createdBy: userId,
    });

    const populatedLead = await Lead.findById(lead._id)
      .populate('createdBy', 'name email')
      .lean();

    return populatedLead as unknown as ILead;
  }

  /**
   * Update an existing lead
   */
  static async updateLead(
    leadId: string,
    input: IUpdateLeadInput,
    userId: string,
    userRole: UserRole
  ): Promise<ILead> {
    const lead = await Lead.findById(leadId);

    if (!lead) {
      throw ApiError.notFound('Lead not found');
    }

    // Sales users can only update their own leads
    if (
      userRole === UserRole.SALES_USER &&
      lead.createdBy.toString() !== userId
    ) {
      throw ApiError.forbidden('You can only update your own leads');
    }

    const updatedLead = await Lead.findByIdAndUpdate(leadId, input, {
      new: true,
      runValidators: true,
    })
      .populate('createdBy', 'name email')
      .lean();

    return updatedLead as unknown as ILead;
  }

  /**
   * Delete a lead
   */
  static async deleteLead(
    leadId: string,
    userId: string,
    userRole: UserRole
  ): Promise<void> {
    const lead = await Lead.findById(leadId);

    if (!lead) {
      throw ApiError.notFound('Lead not found');
    }

    // Sales users can only delete their own leads
    if (
      userRole === UserRole.SALES_USER &&
      lead.createdBy.toString() !== userId
    ) {
      throw ApiError.forbidden('You can only delete your own leads');
    }

    await Lead.findByIdAndDelete(leadId);
  }

  /**
   * Get all leads for CSV export (no pagination)
   */
  static async getLeadsForExport(
    query: ILeadQuery,
    userId: string,
    userRole: UserRole
  ): Promise<ILead[]> {
    const filter: FilterQuery<ILead> = {};

    if (userRole === UserRole.SALES_USER) {
      filter.createdBy = userId;
    }

    if (query.status) {
      filter.status = query.status;
    }

    if (query.source) {
      filter.source = query.source;
    }

    if (query.search) {
      filter.$or = [
        { name: { $regex: query.search, $options: 'i' } },
        { email: { $regex: query.search, $options: 'i' } },
      ];
    }

    const sortQuery: Record<string, 1 | -1> = {
      createdAt: query.sort === SortOrder.OLDEST ? 1 : -1,
    };

    const leads = await Lead.find(filter).sort(sortQuery).lean();

    return leads as unknown as ILead[];
  }
}
