
import { Injectable } from '@angular/core';
import { ParsedImportData } from '../models/parsed-import.model';
import { ImportPreviewData } from '../models/import-preview.model';

import {
  ColumnMapping,
  IMPORT_FIELDS,
  ImportField,
} from '../models/column-mapping.model';

import Papa from 'papaparse';

@Injectable({
  providedIn: 'root',
})
export class ImportService {
  private readonly maxFileSize = 5 * 1024 * 1024;


  async parseCsv(file: File): Promise<ParsedImportData> {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      throw new Error('Please select a CSV file.');
    }

    if (file.size > this.maxFileSize) {
      throw new Error('File size must not exceed 5 MB.');
    }

    if (file.size === 0) {
      throw new Error('The selected file is empty.');
    }

    const text = await file.text();

    const result = Papa.parse<string[]>(text, {
      skipEmptyLines: 'greedy',
    });

    if (result.errors.length > 0) {
      throw new Error(
        `CSV parsing failed: ${result.errors[0].message}`
      );
    }

    const [rawHeaders, ...rows] = result.data;

    if (!rawHeaders?.length || rows.length === 0) {
      throw new Error('CSV file has no data rows.');
    }

    const headers = rawHeaders.map((header, index) =>
      index === 0
        ? header.replace(/^\uFEFF/, '').trim()
        : header.trim()
    );

    if (
      headers.some(header => !header) ||
      new Set(headers).size !== headers.length
    ) {
      throw new Error(
        'CSV contains empty or duplicate column names.'
      );
    }

    return {
      fileName: file.name,
      headers,
      rows,
      totalRows: rows.length,
    };
  }

  createPreview(data: ParsedImportData): ImportPreviewData {
    return {
      fileName: data.fileName,
      headers: data.headers,
      rows: data.rows.slice(0, 10),
      totalRows: data.totalRows,
    };
  }


  suggestMapping(headers: string[]): ColumnMapping {
    const aliases: Record<ImportField, string[]> = {
      orderId: ['orderid', 'id', 'ordernumber'],
      date: ['date', 'orderdate', 'createdat'],
      product: ['product', 'productname', 'item'],
      quantity: ['quantity', 'qty', 'amount'],
      price: ['price', 'unitprice', 'itemprice'],
      status: ['status', 'orderstatus'],
    };

    const mapping: ColumnMapping = {};
    const usedHeaders = new Set<string>();

    for (const field of IMPORT_FIELDS) {
      const match = headers.find(header => {
        const normalized = header
          .toLowerCase()
          .replace(/[\s_-]/g, '');

        return (
          !usedHeaders.has(header) &&
          aliases[field.key].includes(normalized)
        );
      });

      if (match) {
        mapping[field.key] = match;
        usedHeaders.add(match);
      }
    }

    return mapping;
  }

  validateMapping(mapping: ColumnMapping): string[] {
    const errors: string[] = [];

    for (const field of IMPORT_FIELDS) {
      if (field.required && !mapping[field.key]) {
        errors.push(`${field.label} is required.`);
      }
    }

    const selected = Object.values(mapping).filter(
      (value): value is string => Boolean(value)
    );

    if (new Set(selected).size !== selected.length) {
      errors.push(
        'Each CSV column can only be mapped once.'
      );
    }

    return errors;
  }
}
