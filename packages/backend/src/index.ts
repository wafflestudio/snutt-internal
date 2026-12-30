export type SnuttBackend = ReturnType<typeof implSnuttBackend>;

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

type AdminConfigV2 = {
  id: number;
  name: string;
  osType: 'ios' | 'android' | 'web' | 'unknown';
  value: unknown;
  minVersion: string | null;
  maxVersion: string | null;
  createdAt: number;
  updatedAt: number;
};

export const implSnuttBackend = ({ baseUrl, apiKey }: { baseUrl: string; apiKey: string }) => {
  const getHeaders = ({ token, method }: { token?: string; method: Method }): Record<string, string> => {
    const apiKeyHeader = { 'x-access-apikey': apiKey };
    const tokenHeader = token ? { 'x-access-token': token } : null;
    const contentTypeHeader =
      method === 'POST' || method === 'PUT' || method === 'PATCH' ? { 'Content-Type': 'application/json' } : null;
    return { ...apiKeyHeader, ...tokenHeader, ...contentTypeHeader };
  };

  const httpCall = async <R>({
    method,
    path,
    token,
    body,
    headers,
  }: {
    method: Method;
    path: string;
    token?: string;
    body?: Record<string, unknown>;
    headers?: Record<string, string>;
  }) => {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: { ...getHeaders({ token, method }), ...headers },
      body: body && JSON.stringify(body),
    });

    if (response.ok === false) {
      throw await response.json();
    }

    // some v2 endpoints answer 200 with an empty body
    const text = await response.text();
    return (text ? JSON.parse(text) : undefined) as R;
  };

  return {
    http: {
      get: {
        // https://snu4t-api-dev.wafflestudio.com/webjars/swagger-ui/index.html#/default/getPopups
        '/v1/popups': () =>
          httpCall<{
            content: {
              id: string;
              key: string;
              imageUri: string;
              image_uri: string;
              hiddenDays: number;
              hidden_days: number;
            }[];
            totalCount: number;
            nextPageToken: string;
          }>({ method: 'GET', path: '/v1/popups' }),

        // https://snu4t-api-dev.wafflestudio.com/webjars/swagger-ui/index.html#/default/getUserMe
        '/v1/users/me': ({ token }: { token: string }) =>
          httpCall<{
            id: string;
            isAdmin: boolean;
            regDate: string;
            notificationCheckedAt: string;
            email: string;
            localId: string;
            fbName: string;
            nickname: { nickname: string; tag: string };
          }>({ method: 'GET', path: '/v1/users/me', token }),

        // https://snu4t-api-dev.wafflestudio.com/webjars/swagger-ui/index.html#/default/getConfigs_1
        '/v1/configs': ({ headers }: { headers: Record<string, string> }) =>
          httpCall<Record<string, Record<string, unknown>>>({ method: 'GET', path: '/v1/configs', headers }),

        '/v2/admin/configs/{name}': ({
          path: { name },
          accessToken,
        }: {
          path: { name: string };
          accessToken: string;
        }) =>
          httpCall<AdminConfigV2[]>({
            method: 'GET',
            path: `/v2/admin/configs/${encodeURIComponent(name)}`,
            headers: { Authorization: `Bearer ${accessToken}` },
          }),

        '/v1/admin/diary/questions': ({ token }: { token: string }) =>
          httpCall<
            {
              id: string;
              question: string;
              shortQuestion: string;
              answers: string[];
              shortAnswers: string[];
              targetDailyClassTypeIds: string[];
              active: boolean;
            }[]
          >({ method: 'GET', path: '/v1/admin/diary/questions', token }),

        '/v1/admin/diary/dailyClassTypes': ({ token }: { token: string }) =>
          httpCall<
            {
              id: string;
              name: string;
              active: boolean;
            }[]
          >({ method: 'GET', path: '/v1/admin/diary/dailyClassTypes', token }),

        '/v1/admin/users/search': ({ query, token }: { query: { email: string }; token: string }) =>
          httpCall<
            {
              id: string;
              email: string | null;
              isEmailVerified: boolean | null;
              nickname: string;
              localId: string | null;
              isAdmin: boolean;
              active: boolean;
              regDate: string;
              lastLoginTimestamp: number;
              authProviders: ('LOCAL' | 'FACEBOOK' | 'GOOGLE' | 'KAKAO' | 'APPLE')[];
              socialAccounts: {
                googleEmail: string | null;
                kakaoEmail: string | null;
                appleEmail: string | null;
                facebookName: string | null;
              };
            }[]
          >({
            method: 'GET',
            path: `/v1/admin/users/search?email=${encodeURIComponent(query.email)}`,
            token,
          }),

        '/v1/admin/mailLogs': ({ query, token }: { query: { email: string } | { localId: string }; token: string }) =>
          httpCall<
            {
              id: string;
              type: 'VERIFICATION' | 'PASSWORD_RESET' | 'FIND_ID';
              status: 'PENDING' | 'SENT' | 'SUPPRESSED' | 'FAILED' | 'THROTTLED' | 'NO_ACCOUNT' | 'NO_EMAIL';
              email: string | null;
              requestedLocalId: string | null;
              subject: string | null;
              body: string | null;
              errorMessage: string | null;
              createdAt: number;
              updatedAt: number;
            }[]
          >({
            method: 'GET',
            path: `/v1/admin/mailLogs?${new URLSearchParams(query)}`,
            token,
          }),
      },

      post: {
        // v1 로그인 토큰을 v2 access token 으로 교환
        '/v2/auth/token/exchange': ({ body }: { body: { legacyToken: string } }) =>
          httpCall<{ userId: number; accessToken: string; refreshToken: string }>({
            method: 'POST',
            path: '/v2/auth/token/exchange',
            body,
          }),

        // https://snu4t-api-dev.wafflestudio.com/webjars/swagger-ui/index.html#/default/loginLocal
        '/v1/auth/login_local': ({ body }: { body: { id: string; password: string } }) =>
          httpCall<{ user_id: string; token: string; message: string }>({
            method: 'POST',
            path: '/v1/auth/login_local',
            body,
          }),

        // https://snu4t-api-dev.wafflestudio.com/webjars/swagger-ui/index.html#/default/getUploadSignedUris
        '/v1/admin/images/{source}/upload-uris': ({ path, token }: { path: { source: string }; token: string }) =>
          httpCall<{ uploadUri: string; fileOriginUri: string; fileUri: string }[]>({
            method: 'POST',
            path: `/v1/admin/images/${path.source}/upload-uris`,
            token,
          }),

        // https://snu4t-api-dev.wafflestudio.com/webjars/swagger-ui/index.html#/default/insertNotification
        '/v1/admin/insert_noti': ({
          body,
          token,
        }: {
          body: {
            userId?: string;
            title: string;
            body: string;
            insertFcm: boolean;
            type: number;
            dataPayload: Record<string, string>;
          };
          token: string;
        }) => httpCall<{ message: string }>({ method: 'POST', path: '/v1/admin/insert_noti', token, body }),

        // https://snu4t-api-dev.wafflestudio.com/webjars/swagger-ui/index.html#/default/postPopup
        '/v1/admin/diary/questions': ({
          body,
          token,
        }: {
          body: {
            question: string;
            shortQuestion: string;
            answers: string[];
            shortAnswers: string[];
            targetDailyClassTypes: string[];
            active: boolean;
          };
          token: string;
        }) =>
          httpCall<{
            message: string;
          }>({ method: 'POST', path: '/v1/admin/diary/questions', token, body }),

        '/v1/admin/diary/dailyClassTypes': ({ param, token }: { param: { name: string }; token: string }) =>
          httpCall<void>({
            method: 'POST',
            path: `/v1/admin/diary/dailyClassTypes?name=${encodeURIComponent(param.name)}`,
            token,
          }),

        '/v1/admin/popups': ({
          body,
          token,
        }: {
          body: { hiddenDays: number; imageOriginUri: string; key: string };
          token: string;
        }) =>
          httpCall<{
            id: string;
            key: string;
            imageUri: string;
            image_uri: string;
            hiddenDays: string;
            hidden_days: string;
          }>({ method: 'POST', path: '/v1/admin/popups', token, body }),
      },

      patch: {
        '/v2/admin/configs/{name}/{configId}': ({
          path: { name, configId },
          accessToken,
          body,
        }: {
          path: { name: string; configId: number };
          accessToken: string;
          body: Pick<AdminConfigV2, 'osType' | 'value' | 'minVersion' | 'maxVersion'>;
        }) =>
          httpCall<AdminConfigV2>({
            method: 'PATCH',
            path: `/v2/admin/configs/${encodeURIComponent(name)}/${configId}`,
            headers: { Authorization: `Bearer ${accessToken}` },
            body,
          }),
      },

      delete: {
        '/v2/admin/configs/{name}/{configId}': ({
          path: { name, configId },
          accessToken,
        }: {
          path: { name: string; configId: number };
          accessToken: string;
        }) =>
          httpCall<void>({
            method: 'DELETE',
            path: `/v2/admin/configs/${encodeURIComponent(name)}/${configId}`,
            headers: { Authorization: `Bearer ${accessToken}` },
          }),

        // https://snu4t-api-dev.wafflestudio.com/webjars/swagger-ui/index.html#/default/deletePopup
        '/v1/admin/popups/{id}': ({ path: { id }, token }: { path: { id: string }; token: string }) =>
          httpCall<void>({ method: 'DELETE', path: `/v1/admin/popups/${id}`, token }),

        '/v1/admin/diary/dailyClassTypes': ({ name, token }: { name: string; token: string }) =>
          httpCall<void>({
            method: 'DELETE',
            path: `/v1/admin/diary/dailyClassTypes?name=${encodeURIComponent(name)}`,
            token,
          }),

        '/v1/admin/diary/questions/{id}': ({ path: { id }, token }: { path: { id: string }; token: string }) =>
          httpCall<void>({ method: 'DELETE', path: `/v1/admin/diary/questions/${id}`, token }),
      },
    },
  };
};
