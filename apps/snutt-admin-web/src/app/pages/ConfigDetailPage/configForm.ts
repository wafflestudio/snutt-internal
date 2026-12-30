import type { AdminConfig } from '../../../entities/Config';

const VERSION = /^\d+\.\d+\.\d+$/;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Compare JSON values ignoring object key order. */
export const isSameJson = (a: unknown, b: unknown): boolean => {
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => isSameJson(v, b[i]));
  if (isObject(a) && isObject(b)) {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((k) => k in b && isSameJson(a[k], b[k]));
  }
  return a === b;
};

export const parseValue = (
  text: string,
  original: unknown,
): { ok: true; value: unknown } | { ok: false; error: string } => {
  try {
    const value: unknown = JSON.parse(text);
    if (isObject(original) && !isObject(value)) return { ok: false, error: '값은 JSON 객체({ … })여야 합니다.' };
    return { ok: true, value };
  } catch (err) {
    return { ok: false, error: `JSON 형식이 올바르지 않습니다. ${err instanceof Error ? err.message : ''}`.trim() };
  }
};

export const versionError = (version: string) =>
  version.trim() && !VERSION.test(version.trim()) ? '3.10.0처럼 숫자 세 자리로 입력하세요.' : undefined;

export const versionRangeError = (min: string, max: string) => {
  if (!VERSION.test(min.trim()) || !VERSION.test(max.trim())) return undefined;
  const a = min.trim().split('.').map(Number);
  const b = max.trim().split('.').map(Number);
  const i = a.findIndex((n, idx) => n !== b[idx]);
  return i !== -1 && a[i] > b[i] ? '최대 버전이 최소 버전보다 낮습니다.' : undefined;
};

/** "3.5.0 ~", "~ 4.0.0", "3.5.0 ~ 4.0.0". 제한이 없으면 "모든 버전". */
export const versionRange = ({ minVersion, maxVersion }: Pick<AdminConfig, 'minVersion' | 'maxVersion'>) =>
  minVersion || maxVersion ? `${minVersion ?? ''} ~ ${maxVersion ?? ''}`.trim() : '모든 버전';
