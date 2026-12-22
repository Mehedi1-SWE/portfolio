export type ContentLanguage = "PT" | "FR" | "ES";
export type TranslationMap = Partial<Record<ContentLanguage, Record<string, string | string[]>>>;

const TRANSLATABLE_FIELDS = new Set([
  "title", "description", "category", "company", "position",
  "location", "responsibilities", "name", "profession", "message",
  "outcome", "course", "institution"
]);

export async function translateRecord(
  record: Record<string, unknown>
): Promise<TranslationMap> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.warn("OPENAI_API_KEY is missing; saving the English content without generated translations.");
    return {};
  }

  const source: Record<string, string | string[]> = {};
  for (const [key, value] of Object.entries(record)) {
    if (!TRANSLATABLE_FIELDS.has(key)) continue;
    if (typeof value === "string" && value.trim()) source[key] = value;
    if (Array.isArray(value) && value.every((item) => typeof item === "string") && value.length) {
      source[key] = value as string[];
    }
  }
  if (!Object.keys(source).length) return {};

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_TRANSLATION_MODEL || "gpt-4o-mini",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are a professional website translator. Translate the supplied JSON values from English into European Portuguese (PT), French (FR), and Spanish (ES). Preserve meaning, names, URLs, technical terms, product names, and array structure. Return only valid JSON shaped as { \"PT\": { ...same keys... }, \"FR\": { ... }, \"ES\": { ... } }. Do not translate keys.",
        },
        {
          role: "user",
          content: JSON.stringify({ source, requiredLanguages: ["PT", "FR", "ES"] }),
        },
      ],
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Translation provider returned ${response.status}: ${detail.slice(0, 500)}`);
  }

  const payload = await response.json();
  const content = payload.choices?.[0]?.message?.content;
  if (typeof content !== "string") throw new Error("Translation provider returned an empty response.");

  const parsed = JSON.parse(content) as Record<string, Record<string, string | string[]>>;
  const result: TranslationMap = {};
  for (const language of ["PT", "FR", "ES"] as const) {
    const translated = parsed[language];
    if (!translated || typeof translated !== "object") continue;
    const safe: Record<string, string | string[]> = {};
    for (const key of Object.keys(source)) {
      const value = translated[key];
      if (typeof value === "string" || (Array.isArray(value) && value.every((item) => typeof item === "string"))) {
        safe[key] = value;
      }
    }
    if (Object.keys(safe).length) result[language] = safe;
  }
  return result;
}

export async function withGeneratedTranslations<T extends Record<string, unknown>>(record: T) {
  try {
    const translations = await translateRecord(record);
    return {
      ...record,
      translations,
      translationStatus: Object.keys(translations).length === 3 ? "complete" : "pending",
    };
  } catch (error) {
    console.error("Content translation failed; preserving the original English content:", error);
    return { ...record, translationStatus: "pending" };
  }
}
