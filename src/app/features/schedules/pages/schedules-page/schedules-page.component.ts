import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { TrackedItem } from '../../../tracked-items/models/tracked-item.models';
import { TrackedItemsService } from '../../../tracked-items/services/tracked-items.service';
import {
  UsageSchedule,
  UsageScheduleDay,
} from '../../models/usage-schedule.models';
import { UsageSchedulesService } from '../../services/usage-schedules.service';

@Component({
  selector: 'app-schedules-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './schedules-page.component.html',
  styleUrl: './schedules-page.component.scss',
})
export class SchedulesPageComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly itemsService = inject(TrackedItemsService);
  private readonly schedulesService = inject(UsageSchedulesService);
  private readonly cdr = inject(ChangeDetectorRef);

  items: TrackedItem[] = [];
  schedules: UsageSchedule[] = [];
  selectedTrackedItemId: number | null = null;
  selectedDays: UsageScheduleDay[] = [];

  isLoadingItems = false;
  isLoadingSchedules = false;
  isSaving = false;
  errorMessage = '';
  successMessage = '';

  readonly weekdays = [
    { value: UsageScheduleDay.Sunday, label: 'Domingo' },
    { value: UsageScheduleDay.Monday, label: 'Lunes' },
    { value: UsageScheduleDay.Tuesday, label: 'Martes' },
    { value: UsageScheduleDay.Wednesday, label: 'Miércoles' },
    { value: UsageScheduleDay.Thursday, label: 'Jueves' },
    { value: UsageScheduleDay.Friday, label: 'Viernes' },
    { value: UsageScheduleDay.Saturday, label: 'Sábado' },
  ];

  readonly form = this.formBuilder.nonNullable.group({
    quantityPerOccurrence: [
      1,
      [Validators.required, Validators.min(0.001)],
    ],
    startsOn: [this.getTodayLocal(), Validators.required],
    endsOn: [''],
    localTime: [''],
  });

  ngOnInit(): void {
    this.loadItems();
  }

  get selectedItem(): TrackedItem | undefined {
    return this.items.find(
      (item) => item.id === this.selectedTrackedItemId,
    );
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
      }),)
    .subscribe({
      next: (items) => {
        this.items = items.filter((item) => item.isActive);

        if (this.items.length > 0) {
          this.selectedTrackedItemId = this.items[0].id;
          this.loadSchedules();
        }
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
        this.errorMessage = 'No se pudieron cargar tus productos.';
      },
    });
}

  onTrackedItemChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedTrackedItemId = value ? Number(value) : null;
    this.schedules = [];
    this.successMessage = '';
    this.errorMessage = '';

    if (this.selectedTrackedItemId !== null) {
      this.loadSchedules();
    }
  }

  loadSchedules(): void {
    if (this.selectedTrackedItemId === null) {
      return;
    }

    this.isLoadingSchedules = true;

    this.schedulesService
      .getByTrackedItem(this.selectedTrackedItemId)
      .subscribe({
        next: (schedules) => {
          this.schedules = schedules;
          this.isLoadingSchedules = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage = 'No se pudieron cargar los horarios.';
          this.isLoadingSchedules = false;
          this.cdr.markForCheck();
        },
      });
  }

  toggleDay(day: UsageScheduleDay, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;

    if (checked && !this.selectedDays.includes(day)) {
      this.selectedDays = [...this.selectedDays, day].sort((a, b) => a - b);
    } else if (!checked) {
      this.selectedDays = this.selectedDays.filter(
        (selectedDay) => selectedDay !== day,
      );
    }
  }

  createSchedule(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.selectedTrackedItemId === null) {
      this.errorMessage = 'Selecciona un producto.';
      return;
    }

    if (this.form.invalid || this.selectedDays.length === 0) {
      this.form.markAllAsTouched();

      if (this.selectedDays.length === 0) {
        this.errorMessage = 'Selecciona al menos un día.';
      }

      return;
    }

    const values = this.form.getRawValue();

    this.isSaving = true;

    this.schedulesService
      .create(this.selectedTrackedItemId, {
        quantityPerOccurrence: values.quantityPerOccurrence,
        startsOn: values.startsOn,
        endsOn: values.endsOn || null,
        localTime: values.localTime
          ? `${values.localTime}:00`
          : null,
        days: [...this.selectedDays],
      })
      .subscribe({
        next: (schedule) => {
          this.schedules = [...this.schedules, schedule].sort((a, b) =>
            a.startsOn.localeCompare(b.startsOn),
          );

          this.form.reset({
            quantityPerOccurrence: 1,
            startsOn: this.getTodayLocal(),
            endsOn: '',
            localTime: '',

          });

          this.selectedDays = [];
          this.successMessage = 'Horario agregado correctamente.';
          this.isSaving = false;
          this.cdr.markForCheck();
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage =
            error.error?.message ?? 'No se pudo guardar el horario.';
          this.isSaving = false;
          this.cdr.markForCheck();
        },
      });
  }

  formatDays(days: UsageScheduleDay[]): string {
    return days
      .map((day) => this.weekdays.find((weekday) => weekday.value === day)?.label)
      .filter((label): label is string => Boolean(label))
      .join(', ');
  }

  formatTime(time: string | null): string {
    return time ? time.slice(0, 5) : 'Sin hora';
  }

  private getTodayLocal(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
