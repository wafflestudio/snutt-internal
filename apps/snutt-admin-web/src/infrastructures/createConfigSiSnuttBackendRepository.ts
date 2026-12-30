import type { SnuttBackend } from '@si/snutt-backend';

import type { AdminConfig, AdminConfigId } from '../entities/Config';
import type { ConfigRepository } from '../repositories/ConfigRepository';

// v2 access token 유효기간은 2시간이다. 여유를 두고 1시간마다 다시 교환한다.
const ACCESS_TOKEN_REUSE_MS = 60 * 60 * 1000;

export const createConfigSiSnuttBackendRepository = ({
  snuttBackend,
}: {
  snuttBackend: SnuttBackend;
}): ConfigRepository => {
  type AdminConfigDto = Omit<AdminConfig, 'id'> & { id: number };
  const toAdminConfig = (dto: AdminConfigDto): AdminConfig => ({
    ...dto,
    id: dto.id as AdminConfigId,
    minVersion: dto.minVersion ?? null,
    maxVersion: dto.maxVersion ?? null,
  });

  let cached: { token: string; issuedAt: number; accessToken: Promise<string> } | null = null;

  const getAccessToken = (token: string) => {
    if (cached?.token === token && Date.now() - cached.issuedAt < ACCESS_TOKEN_REUSE_MS) return cached.accessToken;

    const accessToken = snuttBackend.http.post['/v2/auth/token/exchange']({ body: { legacyToken: token } }).then(
      (res) => res.accessToken,
    );
    const entry = { token, issuedAt: Date.now(), accessToken };
    cached = entry;
    accessToken.catch(() => {
      if (cached === entry) cached = null;
    });
    return accessToken;
  };

  return {
    getConfigs: (req) =>
      snuttBackend.http.get['/v1/configs']({ headers: { 'x-os-type': req.os, 'x-app-version': req.version } }),

    // v1 은 ios/android 항목을 하나로 합쳐 내려줘서, 무엇을 고치는지 정확히 알 수 있도록 v2 를 쓴다.
    getAdminConfig: async (req) =>
      snuttBackend.http.get['/v2/admin/configs/{name}']({
        path: { name: req.configName },
        accessToken: await getAccessToken(req.token),
      }).then((configs) => configs.map(toAdminConfig)),

    updateAdminConfig: async (req) =>
      snuttBackend.http.patch['/v2/admin/configs/{name}/{configId}']({
        path: { name: req.configName, configId: req.configId },
        accessToken: await getAccessToken(req.token),
        body: req.update,
      }).then(toAdminConfig),

    deleteAdminConfig: async (req) =>
      snuttBackend.http.delete['/v2/admin/configs/{name}/{configId}']({
        path: { name: req.configName, configId: req.configId },
        accessToken: await getAccessToken(req.token),
      }),
  };
};
