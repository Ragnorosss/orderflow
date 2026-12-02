export interface ImportValidationError {
    row: number;
    field: string;
    message: string;
}

export interface ImportValidationResult {
    totalRows: number;
    validRows: number;
    invalidRows: number;
    errors: ImportValidationError[];
}
