
import { Component, inject, signal } from '@angular/core';

import { FileUpload } from '../../features/data-import/ui/file-upload/file-upload';
import { ImportPreview } from '../../features/data-import/ui/import-preview/import-preview';
import { ColumnMapping } from '../../features/data-import/ui/column-mapping/column-mapping';

import { ImportService } from '../../features/data-import/data-access/import';
import { ValidationService } from '../../features/data-import/data-access/validation';

import { ParsedImportData } from '../../features/data-import/models/parsed-import.model';
import { ImportPreviewData } from '../../features/data-import/models/import-preview.model';
import { ImportValidationResult } from '../../features/data-import/models/import-validation.model';
import {
  ColumnMapping as ColumnMappingModel,
} from '../../features/data-import/models/column-mapping.model';

@Component({
  selector: 'app-data-import',
  imports: [
    FileUpload,
    ImportPreview,
    ColumnMapping,
  ],
  templateUrl: './data-import.html',
  styleUrl: './data-import.scss',
})
export class DataImport {
  private readonly importService = inject(ImportService);
  private readonly validationService = inject(ValidationService);

  readonly parsedData = signal<ParsedImportData | null>(null);
  readonly preview = signal<ImportPreviewData | null>(null);

  readonly confirmedMapping =
    signal<ColumnMappingModel | null>(null);

  readonly validation =
    signal<ImportValidationResult | null>(null);

  readonly error = signal<string | null>(null);
  readonly loading = signal(false);

  private fileRequestId = 0;

  async onFileSelected(file: File): Promise<void> {
    const requestId = ++this.fileRequestId;

    this.parsedData.set(null);
    this.preview.set(null);
    this.confirmedMapping.set(null);
    this.validation.set(null);
    this.error.set(null);
    this.loading.set(true);

    try {
      const data = await this.importService.parseCsv(file);

      // Ignore results from an older file selection.
      if (requestId !== this.fileRequestId) {
        return;
      }

      this.parsedData.set(data);
      this.preview.set(
        this.importService.createPreview(data)
      );
    } catch (error) {
      if (requestId !== this.fileRequestId) {
        return;
      }

      this.error.set(
        error instanceof Error
          ? error.message
          : 'Unable to read the selected file.'
      );
    } finally {
      if (requestId === this.fileRequestId) {
        this.loading.set(false);
      }
    }
  }

  onMappingConfirmed(mapping: ColumnMappingModel): void {
    const data = this.parsedData();

    if (!data) {
      return;
    }

    const mappingErrors =
      this.importService.validateMapping(mapping);

    if (mappingErrors.length > 0) {
      this.error.set(mappingErrors.join(' '));
      return;
    }

    this.error.set(null);
    this.confirmedMapping.set({ ...mapping });

    const result = this.validationService.validate(
      data,
      mapping
    );

    this.validation.set(result);
  }

  onMappingChanged(): void {
    this.confirmedMapping.set(null);
    this.validation.set(null);
  }
}
