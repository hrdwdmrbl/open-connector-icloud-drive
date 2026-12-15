import { ProviderRequestError } from "@oomol-lab/open-connector/provider";

export function providerInputError(message: string) {
  return new ProviderRequestError(400, message);
}

export function requiredInputString(value: unknown, fieldName: string) {
  return requiredString(value, fieldName, providerInputError);
}

export function isAbortLikeError(error: unknown) {
  return error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError");
}

function optionalRawString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function optionalString(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  return value.trim() || undefined;
}

export function optionalInteger(value: unknown): number | undefined {
  return typeof value === "number" && Number.isInteger(value) ? value : undefined;
}

function requiredString(
  value: unknown,
  fieldName: string,
  createError: (message: string) => Error = (message) => new Error(message),
): string {
  const result = optionalString(value);
  if (result) {
    return result;
  }

  throw createError(`${fieldName} is required.`);
}

export function requiredRawString(
  value: unknown,
  fieldName: string,
  createError: (message: string) => Error = (message) => new Error(message),
): string {
  const result = optionalRawString(value);
  if (result !== undefined) {
    return result;
  }

  throw createError(`${fieldName} must be a string`);
}
