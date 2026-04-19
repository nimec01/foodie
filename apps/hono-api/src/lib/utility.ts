export function dateObjectToDateString(date?: Date): string | undefined {
  if (!date)
    return undefined;
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
}

export function mergeTags<T extends { id: string; name: string }>(tagArrays: T[][]): T[] {
  return [
    ...new Map(
      tagArrays.flat().map(t => [t.id, t]),
    ).values(),
  ].sort((a, b) => a.name.localeCompare(b.name));
}
