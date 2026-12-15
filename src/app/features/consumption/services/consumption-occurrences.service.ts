import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import {
  ConsumptionOccurrence,
  UpdateConsumptionOccurrenceRequest,
} from '../models/consumption-occurrence.models';

@Injectable({
  providedIn: 'root',
})
export class ConsumptionOccurrencesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getByDateRange(
    trackedItemId: number,
    startDate: string,
    endDate: string,
  ): Observable<ConsumptionOccurrence[]> {
    const params = new HttpParams()
      .set('startDate', startDate)
      .set('endDate', endDate);

    return this.http.get<ConsumptionOccurrence[]>(
      `${this.apiUrl}/items/${trackedItemId}/occurrences`,
      { params },
    );
  }

  update(
    id: number,
    request: UpdateConsumptionOccurrenceRequest,
  ): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/occurrences/${id}`,
      request,
    );
  }
}
