const KEY = "qa-atlas:completed-lessons";

export function getCompletedLessons(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function markLessonComplete(slug: string): void {
  const completed = new Set(getCompletedLessons());
  completed.add(slug);
  localStorage.setItem(KEY, JSON.stringify([...completed]));
}

export function isLessonComplete(slug: string): boolean {
  return getCompletedLessons().includes(slug);
}