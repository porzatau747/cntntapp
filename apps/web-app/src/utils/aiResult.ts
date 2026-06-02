export function cleanAIResult(value: unknown) {
  if (typeof value !== "string") return "";

  const trimmed = value.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return (fenced ? fenced[1] : trimmed).trim();
}

export function parseAIJsonResult<T = Record<string, unknown>>(value: string): T | null {
  try {
    return JSON.parse(cleanAIResult(value)) as T;
  } catch {
    return null;
  }
}

export function joinPromptLines(items: unknown) {
  return Array.isArray(items) ? items.join("\n") : String(items || "");
}
