import { Router } from 'express';
import { body, param, query } from 'express-validator';
import { LeadController } from '../controllers/leadController';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validate } from '../middleware/validate';
import { LeadStatus, LeadSource, SortOrder, UserRole } from '../types';

const router = Router();

// All lead routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/leads/export/csv
 * @desc    Export leads as CSV file
 * @access  Private
 * NOTE: This must be defined BEFORE /:id to avoid route conflicts
 */
router.get(
  '/export/csv',
  [
    query('status')
      .optional()
      .isIn(Object.values(LeadStatus))
      .withMessage(`Status must be one of: ${Object.values(LeadStatus).join(', ')}`),
    query('source')
      .optional()
      .isIn(Object.values(LeadSource))
      .withMessage(`Source must be one of: ${Object.values(LeadSource).join(', ')}`),
    query('search').optional().isString().trim(),
    query('sort')
      .optional()
      .isIn(Object.values(SortOrder))
      .withMessage(`Sort must be one of: ${Object.values(SortOrder).join(', ')}`),
    validate,
  ],
  LeadController.exportCSV
);

/**
 * @route   GET /api/leads
 * @desc    Get all leads with filtering, searching, sorting, and pagination
 * @access  Private
 */
router.get(
  '/',
  [
    query('status')
      .optional()
      .isIn(Object.values(LeadStatus))
      .withMessage(`Status must be one of: ${Object.values(LeadStatus).join(', ')}`),
    query('source')
      .optional()
      .isIn(Object.values(LeadSource))
      .withMessage(`Source must be one of: ${Object.values(LeadSource).join(', ')}`),
    query('search').optional().isString().trim(),
    query('sort')
      .optional()
      .isIn(Object.values(SortOrder))
      .withMessage(`Sort must be one of: ${Object.values(SortOrder).join(', ')}`),
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100'),
    validate,
  ],
  LeadController.getLeads
);

/**
 * @route   GET /api/leads/:id
 * @desc    Get single lead details
 * @access  Private
 */
router.get(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid lead ID'),
    validate,
  ],
  LeadController.getLeadById
);

/**
 * @route   POST /api/leads
 * @desc    Create a new lead
 * @access  Private
 */
router.post(
  '/',
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ min: 2, max: 100 })
      .withMessage('Name must be between 2 and 100 characters'),
    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email is required')
      .isEmail()
      .withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('status')
      .optional()
      .isIn(Object.values(LeadStatus))
      .withMessage(`Status must be one of: ${Object.values(LeadStatus).join(', ')}`),
    body('source')
      .notEmpty()
      .withMessage('Source is required')
      .isIn(Object.values(LeadSource))
      .withMessage(`Source must be one of: ${Object.values(LeadSource).join(', ')}`),
    validate,
  ],
  LeadController.createLead
);

/**
 * @route   PUT /api/leads/:id
 * @desc    Update a lead
 * @access  Private
 */
router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid lead ID'),
    body('name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Name must be between 2 and 100 characters'),
    body('email')
      .optional()
      .trim()
      .isEmail()
      .withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('status')
      .optional()
      .isIn(Object.values(LeadStatus))
      .withMessage(`Status must be one of: ${Object.values(LeadStatus).join(', ')}`),
    body('source')
      .optional()
      .isIn(Object.values(LeadSource))
      .withMessage(`Source must be one of: ${Object.values(LeadSource).join(', ')}`),
    validate,
  ],
  LeadController.updateLead
);

/**
 * @route   DELETE /api/leads/:id
 * @desc    Delete a lead
 * @access  Private (Admin only)
 */
router.delete(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid lead ID'),
    validate,
  ],
  authorize(UserRole.ADMIN),
  LeadController.deleteLead
);

export default router;
