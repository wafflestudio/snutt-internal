import type { AdminConfig, AdminConfigId, AdminConfigUpdate, Config } from '../entities/Config';
import type { OS, Version } from '../entities/NativeClient';

export type ConfigRepository = {
  getConfigs: (req: { os: OS; version: Version }) => Promise<Config>;
  getAdminConfig: (req: { configName: string; token: string }) => Promise<AdminConfig[]>;
  updateAdminConfig: (req: {
    configName: string;
    configId: AdminConfigId;
    update: AdminConfigUpdate;
    token: string;
  }) => Promise<AdminConfig>;
  deleteAdminConfig: (req: { configName: string; configId: AdminConfigId; token: string }) => Promise<void>;
};
