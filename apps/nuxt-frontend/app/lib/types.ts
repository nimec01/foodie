import type { DishType } from '@nimec/hono-api';

export interface FilterOptions {
  searchText: string;
  type?: DishType;
  sortKey: 'name' | 'lastServedAt';
  sortOrder: 'asc' | 'desc';
}
