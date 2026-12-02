
import { Injectable } from '@angular/core';

import { ParsedImportData } from '../models/parsed-import.model';
import {
    ColumnMapping,
    ImportField,
} from '../models/column-mapping.model';
import {
    ImportValidationError,
    ImportValidationResult,
} from '../models/import-validation.model';

@Injectable({
    providedIn: 'root',
})
export class ValidationService {
    private readonly allowedStatuses = new Set([
        'pending',
        'completed',
        'cancelled',
    ]);

    validate(
        data: ParsedImportData,
        mapping: ColumnMapping
    ): ImportValidationResult {
        const errors: ImportValidationError[] = [];
        const seenOrderIds = new Set<string>();

        let validRows = 0;
        let invalidRows = 0;

        const columnIndexes = this.resolveIndexes(
            data.headers,
            mapping
        );

        data.rows.forEach((row, index) => {
            // CSV header is row 1.
            const rowNumber = index + 2;
            const previousErrorCount = errors.length;

            if (row.length !== data.headers.length) {
                errors.push({
                    row: rowNumber,
                    field: 'row',
                    message:
                        `Expected ${data.headers.length} columns, ` +
                        `received ${row.length}.`,
                });
            }

            const getValue = (field: ImportField): string => {
                const columnIndex = columnIndexes[field];

                if (columnIndex === undefined) {
                    return '';
                }

                return (row[columnIndex] ?? '').trim();
            };

            const orderId = getValue('orderId');
            const date = getValue('date');
            const product = getValue('product');
            const quantity = getValue('quantity');
            const price = getValue('price');
            const status = getValue('status');

            if (!orderId) {
                this.addError(
                    errors,
                    rowNumber,
                    'orderId',
                    'Order ID is required.'
                );
            } else {
                const normalizedId = orderId.toLowerCase();

                if (seenOrderIds.has(normalizedId)) {
                    this.addError(
                        errors,
                        rowNumber,
                        'orderId',
                        'Duplicate Order ID.'
                    );
                }

                seenOrderIds.add(normalizedId);
            }

            if (!this.isValidDate(date)) {
                this.addError(
                    errors,
                    rowNumber,
                    'date',
                    'Date must be a valid YYYY-MM-DD date.'
                );
            }

            if (!product) {
                this.addError(
                    errors,
                    rowNumber,
                    'product',
                    'Product is required.'
                );
            }

            const quantityNumber = Number(quantity);

            if (
                !quantity ||
                !Number.isSafeInteger(quantityNumber) ||
                quantityNumber <= 0
            ) {
                this.addError(
                    errors,
                    rowNumber,
                    'quantity',
                    'Quantity must be a positive integer.'
                );
            }

            const priceNumber = Number(price);

            if (
                !price ||
                !Number.isFinite(priceNumber) ||
                priceNumber < 0 ||
                !/^\d+(\.\d{1,2})?$/.test(price)
            ) {
                this.addError(
                    errors,
                    rowNumber,
                    'price',
                    'Price must be a non-negative number with up to 2 decimals.'
                );
            }

            if (
                columnIndexes.status !== undefined &&
                status &&
                !this.allowedStatuses.has(status.toLowerCase())
            ) {
                this.addError(
                    errors,
                    rowNumber,
                    'status',
                    'Unsupported order status.'
                );
            }

            if (errors.length === previousErrorCount) {
                validRows++;
            } else {
                invalidRows++;
            }
        });

        return {
            totalRows: data.rows.length,
            validRows,
            invalidRows,
            errors,
        };
    }

    private resolveIndexes(
        headers: string[],
        mapping: ColumnMapping
    ): Partial<Record<ImportField, number>> {
        const indexes: Partial<Record<ImportField, number>> = {};

        for (const field of Object.keys(mapping) as ImportField[]) {
            const header = mapping[field];

            if (!header) {
                continue;
            }

            const index = headers.indexOf(header);

            if (index >= 0) {
                indexes[field] = index;
            }
        }

        return indexes;
    }

    private isValidDate(value: string): boolean {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            return false;
        }

        const parsed = new Date(`${value}T00:00:00Z`);

        return (
            !Number.isNaN(parsed.getTime()) &&
            parsed.toISOString().slice(0, 10) === value
        );
    }

    private addError(
        errors: ImportValidationError[],
        row: number,
        field: string,
        message: string
    ): void {
        errors.push({ row, field, message });
    }
}
