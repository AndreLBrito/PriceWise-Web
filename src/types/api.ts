export type ApiResponse<T> = {
  data: T | null;
  error: ApiError | null;
  success: boolean;
};

export type PaginatedResponse<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type ApiError = {
  code?: string;
  message: string;
  statusCode?: number;
  details?: unknown;
};
