import jwt from 'jsonwebtoken';
import User from '../models/User';
import { IRegisterInput, ILoginInput, IUserPayload, IUser } from '../types';
import { ApiError } from '../utils/ApiError';

/**
 * Authentication service
 * Contains all auth-related business logic
 */
export class AuthService {
  /**
   * Generate JWT token for a user
   */
  private static generateToken(user: IUser): string {
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw ApiError.internal('JWT_SECRET is not configured');
    }

    const payload: IUserPayload = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    // 24 hours in seconds
    const expiresInSeconds = 86400;

    return jwt.sign(payload, jwtSecret, { expiresIn: expiresInSeconds });
  }

  /**
   * Register a new user
   */
  static async register(input: IRegisterInput) {
    const { name, email, password, role } = input;

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      throw ApiError.conflict('User with this email already exists');
    }

    // Create user
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role,
    });

    // Generate token
    const token = AuthService.generateToken(user);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }

  /**
   * Login an existing user
   */
  static async login(input: ILoginInput) {
    const { email, password } = input;

    // Find user with password field included
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    // Compare passwords
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    // Generate token
    const token = AuthService.generateToken(user);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }

  /**
   * Get current user profile
   */
  static async getProfile(userId: string) {
    const user = await User.findById(userId);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    };
  }
}
