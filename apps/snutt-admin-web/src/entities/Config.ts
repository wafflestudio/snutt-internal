import { type Brand } from '@si/utils';

type Data = Record<string, unknown>;
export type Config = Record<string, Data>;
export type AdminConfigId = Brand<number, 'AdminConfigId'>;
export type AdminConfigOS = 'ios' | 'android' | 'web' | 'unknown';

/** OS 하나에 대한 조건 하나. 같은 값이라도 OS 마다 별도 항목이다. */
export type AdminConfig = {
  id: AdminConfigId;
  osType: AdminConfigOS;
  value: unknown;
  minVersion: string | null;
  maxVersion: string | null;
};

export type AdminConfigUpdate = Pick<AdminConfig, 'osType' | 'value' | 'minVersion' | 'maxVersion'>;
