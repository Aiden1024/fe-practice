// hooks/useFetch.ts
import { useState, useEffect, useCallback } from 'react';
import { ApiError } from '@/api-utils/api';

// 定义 hook 的配置选项
interface UseFetchOptions<T> {
  fetchFunction: () => Promise<T>; // 接受一个返回 Promise 的函数
  initialData?: T;
  enabled?: boolean;
  dependencies?: any[];
}

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
  refetch: () => Promise<void>;
}

export function useFetch<T = any>({
  fetchFunction,
  initialData = null,
  enabled = true,
  dependencies = [],
}: UseFetchOptions<T>): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await fetchFunction();
      setData(result);
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

  useEffect(() => {
    if (enabled) {
      fetchData();
    }
  }, [enabled, fetchData, ...dependencies]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}