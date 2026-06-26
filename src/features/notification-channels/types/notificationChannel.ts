export type NotificationChannelType = 'Webhook' | 'Email';

export type NotificationChannel = {
  id: string;
  type: NotificationChannelType;
  name: string;
  destination: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string | null;
};

export type CreateNotificationChannelRequest = {
  type: NotificationChannelType;
  name: string;
  destination: string;
};

export type UpdateNotificationChannelRequest = CreateNotificationChannelRequest;

export type NotificationChannelListParams = {
  isActive?: boolean;
  page: number;
  pageSize: number;
  search?: string;
  sortBy?: 'name' | 'type' | 'destination' | 'createdAt' | 'updatedAt' | 'isActive';
  sortDirection?: 'asc' | 'desc';
};
