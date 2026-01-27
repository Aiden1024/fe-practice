// utils/api.ts
import axios, { AxiosResponse, AxiosError } from 'axios';

// 创建axios实例
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 响应数据类型
export interface ApiResponse<T = any> {
  data: T;
  status: number;
  message?: string;
}

// 错误类型
export interface ApiError {
  message: string;
  status?: number;
  data?: any;
}

// 通用的GET请求函数
export async function get<T = any>(
  url: string,
  params?: Record<string, any>,
  config?: any
): Promise<ApiResponse<T>> {
  try {
    const response: AxiosResponse<T> = await api.get(url, {
      params,
      ...config,
    });

    return {
      data: response.data,
      status: response.status,
      message: response.statusText,
    };
  } catch (error) {
    const axiosError = error as AxiosError;
    throw {
      message: axiosError.message,
      status: axiosError.response?.status,
      data: axiosError.response?.data,
    } as ApiError;
  }
}

// 如果你也想要POST，可以这样：
export async function post<T = any>(
  url: string,
  data?: any,
  config?: any
): Promise<ApiResponse<T>> {
  try {
    const response: AxiosResponse<T> = await api.post(url, data, config);
    
    return {
      data: response.data,
      status: response.status,
      message: response.statusText,
    };
  } catch (error) {
    const axiosError = error as AxiosError;
    throw {
      message: axiosError.message,
      status: axiosError.response?.status,
      data: axiosError.response?.data,
    } as ApiError;
  }
}

// 导出api实例，方便直接使用
export default api;