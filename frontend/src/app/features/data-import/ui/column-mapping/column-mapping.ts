
import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  effect
} from '@angular/core';

import { ImportService } from '../../data-access/import';
import {
  ColumnMapping as ColumnMappingModel,
  ImportField,
  IMPORT_FIELDS,
} from '../../models/column-mapping.model';

@Component({
  selector: 'app-column-mapping',
  templateUrl: './column-mapping.html',
  styleUrl: './column-mapping.scss',
})
export class ColumnMapping {
  private readonly importService = inject(ImportService);

  readonly headers = input.required<string[]>();

  readonly mappingConfirmed = output<ColumnMappingModel>();

  readonly fields = IMPORT_FIELDS;

  readonly mappingChanged = output<void>();

  readonly mapping = signal<ColumnMappingModel>({});

  readonly errors = computed(() =>
    this.importService.validateMapping(this.mapping())
  );

  readonly isValid = computed(
    () => this.errors().length === 0
  );


  constructor() {
    effect(() => {
      const headers = this.headers();

      this.mapping.set(
        this.importService.suggestMapping(headers)
      );
    });
  }

  updateField(field: ImportField, event: Event): void {
    const select = event.target as HTMLSelectElement;
    const value = select.value;

    this.mapping.update(current => {
      const next = { ...current };

      if (value) {
        next[field] = value;
      } else {
        delete next[field];
      }

      return next;
    });
    this.mappingChanged.emit();
  }

  confirm(): void {
    if (!this.isValid()) {
      return;
    }

    this.mappingConfirmed.emit({ ...this.mapping() });
  }
}
