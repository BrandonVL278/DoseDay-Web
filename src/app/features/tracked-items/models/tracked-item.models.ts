export interface CreateTrackedItemRequest {
  name: string;
  startingQuantity: number;
  unit: string;
  colorHex: string;
  alertThresholdPercent: number;
}

export interface UpdateTrackedItemRequest {
  name: string;
  unit: string;
  colorHex: string;
  alertThresholdPercent: number;
  isActive: boolean;
}

export interface TrackedItem {
  id: number;
  name: string;
  startingQuantity: number;
  unit: string;
  colorHex: string;
  alertThresholdPercent: number;
  isActive: boolean;
}
