import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import {
  CreateTrackedItemRequest,
  TrackedItem,
  UpdateTrackedItemRequest,
} from '../models/tracked-item.models';

@Injectable({
  providedIn: 'root',
})
export class TrackedItemsService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/items`;

  getAll(): Observable<TrackedItem[]> {
    return this.http.get<TrackedItem[]>(this.url);
  }

  getById(id: number): Observable<TrackedItem> {
    return this.http.get<TrackedItem>(`${this.url}/${id}`);
  }

  create(request: CreateTrackedItemRequest): Observable<TrackedItem> {
    return this.http.post<TrackedItem>(this.url, request);
  }

  update(id: number, request: UpdateTrackedItemRequest): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, request);
  }
}
