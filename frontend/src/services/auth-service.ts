import { API_PATHS } from '@/lib/api-paths';
import axiosInstance from '@/lib/axios-instance';
import type { ROLE } from '@/types/auth';

const login = async (email: string, password: string, role: ROLE) => {
  try {
    const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
      email,
      password,
      role,
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: 'An unknown error occured while login' };
  }
};

const signup = async (name: string, email: string, password: string, role: ROLE) => {
  try {
    const response = await axiosInstance.post(API_PATHS.AUTH.SIGNUP, {
      name,
      email,
      password,
      role,
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: 'An unknown error occured while signup' };
  }
};
const authService = {
  login,
  signup,
};

export default authService;
