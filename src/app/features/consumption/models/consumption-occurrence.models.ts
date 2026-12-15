export enum ConsumptionStatus {
  Pending = 0,
  Consumed = 1,
  Skipped = 2,
  Partial = 3,
}

export interface ConsumptionOccurrence {
  id: number;
  usageScheduleId: number;
  occurrenceDate: string;
  scheduledTime: string | null;
  plannedQuantity: number;
  consumedQuantity: number;
  status: ConsumptionStatus;
  createdAt: string;
}

export interface UpdateConsumptionOccurrenceRequest {
  status: ConsumptionStatus;
  consumedQuantity: number | null;
}
