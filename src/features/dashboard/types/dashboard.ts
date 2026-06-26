export type DashboardSummary = {
  totalProducts: number;
  activeProducts: number;
  inactiveProducts: number;
  totalStores: number;
  activeStores: number;
  inactiveStores: number;
  totalPriceHistories: number;
  totalPriceAlerts: number;
  activePriceAlerts: number;
  totalAlertNotifications: number;
  lowestPriceRegistered: number | null;
  highestPriceRegistered: number | null;
  averagePriceRegistered: number | null;
  lastPriceCapturedAt: string | null;
};

export type DashboardAlertsSummary = {
  totalAlerts: number;
  activeAlerts: number;
  inactiveAlerts: number;
  totalNotifications: number;
  notificationsLastSevenDays: number;
  notificationsLastThirtyDays: number;
  lastNotificationAt: string | null;
};
