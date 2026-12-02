
export const IMPORT_FIELDS = [
  { key: 'orderId', label: 'Order ID', required: true },
  { key: 'date', label: 'Order Date', required: true },
  { key: 'product', label: 'Product', required: true },
  { key: 'quantity', label: 'Quantity', required: true },
  { key: 'price', label: 'Unit Price', required: true },
  { key: 'status', label: 'Status', required: false },
] as const;

export type ImportField =
  (typeof IMPORT_FIELDS)[number]['key'];

export type ColumnMapping =
  Partial<Record<ImportField, string>>;
