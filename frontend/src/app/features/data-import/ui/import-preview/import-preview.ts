
import { Component, input } from '@angular/core';
import { ImportPreviewData } from '../../models/import-preview.model';

@Component({
  selector: 'app-import-preview',
  templateUrl: './import-preview.html',
  styleUrl: './import-preview.scss',
})
export class ImportPreview {
  readonly data = input.required<ImportPreviewData>();
}
