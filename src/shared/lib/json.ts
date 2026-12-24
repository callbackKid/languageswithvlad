import { asText } from './util';

type JsonObject = Record<string, unknown>;

export const isObject = (value: unknown): value is JsonObject =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export const asObject = (value: unknown): JsonObject => (isObject(value) ? value : {});

export const asArray = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

export const asTexts = (value: unknown): string[] => asArray(value).map(asText).filter(Boolean);

export const asObjectText = (raw: unknown) => {
  const object = asObject(raw);

  return { title: asText(object.title), text: asText(object.text) };
};
