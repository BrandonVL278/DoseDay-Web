import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { RouterLink } from '@angular/router';

import { TrackedItem } from '../../../tracked-items/models/tracked-item.models';
import { TrackedItemsService } from '../../../tracked-items/services/tracked-items.service';
import {
  ConsumptionOccurrence,
  ConsumptionStatus,
} from '../../models/consumption-occurrence.models';
import { ConsumptionOccurrencesService } from '../../services/consumption-occurrences.service';

@Component({
  selector: 'app-consumption-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './consumption-page.component.html',
  styleUrl: './consumption-page.component.scss',
})
export class ConsumptionPageComponent implements OnInit {
  private readonly itemsService = inject(TrackedItemsService);
  private readonly occurrencesService = inject(ConsumptionOccurrencesService);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly status = ConsumptionStatus;

  items: TrackedItem[] = [];
  occurrences: ConsumptionOccurrence[] = [];
  selectedTrackedItemId: number | null = null;
  selectedDate = this.toLocalDate(new Date());
  partialQuantities: Record<number, number> = {};

  isLoadingItems = false;
  isLoadingOccurrences = false;
  savingOccurrenceId: number | null = null;
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    this.loadItems();
  }

  get selectedItem(): TrackedItem | undefined {
    return this.items.find((item) => item.id === this.selectedTrackedItemId);
  }

  loadItems(): void {
    this.isLoadingItems = true;
    this.errorMessage = '';

    this.itemsService
      .getAll()
      .pipe(
        finalize(() => {
          this.isLoadingItems = false;
          this.cdr.markForCheck();
        }),
      )
      .subscribe({
        next: (items) => {
          this.items = items.filter((item) => item.isActive);

          if (this.items.length > 0) {
            this.selectedTrackedItemId = this.items[0].id;
            this.loadOccurrences();
          }
        },
        error: (error) => {
          console.error('Error al cargar productos:', error);
          this.errorMessage = 'No se pudieron cargar tus productos.';
        },
      });
  }

  onItemChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedTrackedItemId = value ? Number(value) : null;
    this.occurrences = [];
    this.successMessage = '';
    this.errorMessage = '';

    if (this.selectedTrackedItemId !== null) {
      this.loadOccurrences();
    }
  }

  onDateChange(event: Event): void {
    this.selectedDate = (event.target as HTMLInputElement).value;
    this.loadOccurrences();
  }

  changeDate(days: number): void {
    const date = new Date(`${this.selectedDate}T12:00:00`);
    date.setDate(date.getDate() + days);
    this.selectedDate = this.toLocalDate(date);
    this.loadOccurrences();
  }

  goToToday(): void {
    this.selectedDate = this.toLocalDate(new Date());
    this.loadOccurrences();
  }

  loadOccurrences(): void {
    if (this.selectedTrackedItemId === null) {
      return;
    }

    this.isLoadingOccurrences = true;
    this.errorMessage = '';

    this.occurrencesService
      .getByDateRange(
        this.selectedTrackedItemId,
        this.selectedDate,
        this.selectedDate,
      )
      .pipe(
        finalize(() => {
          this.isLoadingOccurrences = false;
          this.cdr.markForCheck();
        }),
      )
      .subscribe({
        next: (occurrences) => {
          this.occurrences = occurrences;
          this.partialQuantities = {};
        },
        error: (error) => {
          console.error('Error al cargar consumos:', error);
          this.errorMessage = 'No se pudieron cargar los consumos.';
        },
      });
  }

  setPartialQuantity(id: number, event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);

    this.partialQuantities = {
      ...this.partialQuantities,
      [id]: value,
    };
  }

  markConsumed(occurrence: ConsumptionOccurrence): void {
    this.updateOccurrence(
      occurrence,
      ConsumptionStatus.Consumed,
      occurrence.plannedQuantity,
      'Consumo registrado.',
    );
  }

  markSkipped(occurrence: ConsumptionOccurrence): void {
    this.updateOccurrence(
      occurrence,
      ConsumptionStatus.Skipped,
      0,
      'Consumo marcado como omitido.',
    );
  }

  markPartial(occurrence: ConsumptionOccurrence): void {
    const quantity = this.partialQuantities[occurrence.id];

    if (
      !quantity ||
      quantity <= 0 ||
      quantity >= occurrence.plannedQuantity
    ) {
      this.errorMessage =
        'La cantidad parcial debe ser mayor que cero y menor que la planeada.';
      return;
    }

    this.updateOccurrence(
      occurrence,
      ConsumptionStatus.Partial,
      quantity,
      'Consumo parcial registrado.',
    );
  }

  statusLabel(value: ConsumptionStatus): string {
    switch (value) {
      case ConsumptionStatus.Pending:
        return 'Pendiente';
      case ConsumptionStatus.Consumed:
        return 'Consumido';
      case ConsumptionStatus.Skipped:
        return 'Omitido';
      case ConsumptionStatus.Partial:
        return 'Parcial';
      default:
        return 'Desconocido';
    }
  }

  formatTime(time: string | null): string {
    return time ? time.slice(0, 5) : 'Sin hora';
  }

  private updateOccurrence(
    occurrence: ConsumptionOccurrence,
    newStatus: ConsumptionStatus,
    consumedQuantity: number,
    successMessage: string,
  ): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.savingOccurrenceId = occurrence.id;

    this.occurrencesService
      .update(occurrence.id, {
        status: newStatus,
        consumedQuantity,
      })
      .subscribe({
        next: () => {
          this.savingOccurrenceId = null;
          this.successMessage = successMessage;
          this.cdr.markForCheck();
          this.loadOccurrences();
        },
        error: (error: HttpErrorResponse) => {
          this.savingOccurrenceId = null;
          this.errorMessage =
            error.error?.message ?? 'No se pudo actualizar el consumo.';
          this.cdr.markForCheck();
        },
      });
  }

  private toLocalDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
