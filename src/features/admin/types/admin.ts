export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  failedLoginAttempts: number;
  lockedUntilUtc: string | null;
  createdAtUtc: string;
};

export type AuditLog = {
  id: string;
  userId: string | null;
  action: string;
  entityName: string;
  entityId: string | null;
  oldValues: string | null;
  newValues: string | null;
  ipAddress: string | null;
  userAgent: string | null;
  correlationId: string | null;
  createdAtUtc: string;
};

export type OutboxMessage = {
  id: string;
  type: string;
  status: string;
  retryCount: number;
  maxRetries: number;
  nextAttemptAt: string;
  processedAt: string | null;
  errorMessage: string | null;
  correlationId: string | null;
  createdAtUtc: string;
  updatedAtUtc: string | null;
};

export type PriceCheckStatus = {
  enabled: boolean;
  intervalInMinutes: number;
  maxProductsPerExecution: number;
  lastExecutionAt: string | null;
  lastExecutionStatus: string | null;
  lastExecutionMessage: string | null;
};

export type PriceCheckRun = {
  executedAt: string;
  status: string;
  message: string;
  productsChecked: number;
  historiesCreated: number;
  productsSkipped: number;
  productsFailed: number;
};
