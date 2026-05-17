import api from './api';
import {
  ILoginCredentials,
  IRegisterCredentials,
  IAuthResponse,
  IUser,
  IApiResponse,
} from '../types';

/**
 * Authentication API service
 */
export const authService = {
  async register(credentials: IRegisterCredentials): Promise<IAuthResponse> {
    const response = await api.post<IApiResponse<IAuthResponse>>(
      '/auth/register',
      credentials
    );
    return response.data.data!;
  },

  async login(credentials: ILoginCredentials): Promise<IAuthResponse> {
    const response = await api.post<IApiResponse<IAuthResponse>>(
      '/auth/login',
      credentials
    );
    return response.data.data!;
  },

  async getProfile(): Promise<IUser> {
    const response = await api.get<IApiResponse<IUser>>('/auth/me');
    return response.data.data!;
  },
};
