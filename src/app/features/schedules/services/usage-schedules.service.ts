import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import {
  CreateUsageScheduleRequest,
  UpdateUsageScheduleRequest,
  UsageSchedule,
} from '../models/usage-schedule.models';

@Injectable({
  providedIn: 'root',
})
export class UsageSchedulesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getByTrackedItem(trackedItemId: number): Observable<UsageSchedule[]> {
    return this.http.get<UsageSchedule[]>(
      `${this.apiUrl}/items/${trackedItemId}/schedules`,
    );
  }

  create(
    trackedItemId: number,
    request: CreateUsageScheduleRequest,
  ): Observable<UsageSchedule> {
    return this.http.post<UsageSchedule>(
      `${this.apiUrl}/items/${trackedItemId}/schedules`,
      request,
    );
  }

  update(
    id: number,
    request: UpdateUsageScheduleRequest,
  ): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/schedules/${id}`,
      request,
    );
  }
}
