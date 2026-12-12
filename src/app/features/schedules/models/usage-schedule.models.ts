export enum UsageScheduleDay {
  Sunday = 0,
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6,
}

export interface CreateUsageScheduleRequest {
  quantityPerOccurrence: number;
  startsOn: string;
  endsOn: string | null;
  localTime: string | null;
  days: UsageScheduleDay[];
}

export interface UpdateUsageScheduleRequest
  extends CreateUsageScheduleRequest {
  isActive: boolean;
}

export interface UsageSchedule {
  id: number;
  trackedItemId: number;
  quantityPerOccurrence: number;
  startsOn: string;
  endsOn: string | null;
  localTime: string | null;
  isActive: boolean;
  days: UsageScheduleDay[];
}
