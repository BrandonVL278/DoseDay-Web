import { Component, OnInit, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { TrackedItemsService } from '../../services/tracked-items.service';
import { TrackedItem } from '../../models/tracked-item.models';

@Component({
  selector: 'app-tracked-items-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './tracked-items-page.component.html',
  styleUrl: './tracked-items-page.component.scss',
})
export class TrackedItemsPageComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly trackedItemsService = inject(TrackedItemsService);

  items: TrackedItem[] = [];
  isLoading = false;
  isSaving = false;
  errorMessage = '';
  successMessage = '';

  readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    startingQuantity: [1, [Validators.required, Validators.min(0.001)]],
    unit: ['', [Validators.required, Validators.maxLength(30)]],
    colorHex: [
      '#3B82F6',
      [Validators.pattern(/^#[0-9A-Fa-f]{6}$/)],
    ],
    alertThresholdPercent: [
      20,
      [Validators.required, Validators.min(1), Validators.max(100)],
    ],
  });

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.trackedItemsService.getAll().subscribe({
      next: (items) => {
        this.items = items;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'No se pudieron cargar tus productos.';
        this.isLoading = false;
      },
    });
  }

  createItem(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSaving = true;

    this.trackedItemsService.create(this.form.getRawValue()).subscribe({
      next: (createdItem) => {
        this.items = [...this.items, createdItem].sort((a, b) =>
          a.name.localeCompare(b.name),
        );

        this.form.reset({
          name: '',
          startingQuantity: 1,
          unit: '',
          colorHex: '#3B82F6',
          alertThresholdPercent: 20,
        });

        this.successMessage = 'Producto agregado correctamente.';
        this.isSaving = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage =
          error.error?.message ?? 'No se pudo agregar el producto.';
        this.isSaving = false;
      },
    });
  }
}
