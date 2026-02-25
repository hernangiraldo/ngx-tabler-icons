export function upperCamelCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/(?:^|[-_\s])(\w)/g, (_, firstLetter: string) =>
      firstLetter.toUpperCase()
    );
}
