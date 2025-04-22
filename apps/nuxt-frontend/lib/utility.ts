import { addDays } from 'date-fns';

export function dateObjectToDateString(date?: Date): string | undefined {
  if (!date) {
    return undefined;
  }
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
}

export function formatDate(
  date: Date | undefined | null,
  locale: string,
): string | undefined {
  return date?.toLocaleDateString(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function optionalAddDays(
  date: Date | undefined,
  days: number,
): Date | undefined {
  if (!date) {
    return undefined;
  }
  return addDays(date, days);
}
