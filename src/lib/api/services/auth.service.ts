import { apiClient } from "../client";
import type {
  AuthMeResponse,
  AuthUser,
  RegistrationImageUploadResponse,
} from "../models";
import { mapApiResult } from "../result";
import type { ApiResult, ApiServiceOptions } from "../types";

export const authService = {
  me(options?: ApiServiceOptions): Promise<ApiResult<AuthUser>> {
    return mapApiResult(
      apiClient.get<AuthMeResponse>("/v1/auth/me", options),
      (response) => response.user
    );
  },

  uploadRegistrationImage(
    image: File | Blob,
    options?: ApiServiceOptions
  ): Promise<ApiResult<string>> {
    const body = new FormData();
    body.append("image", image);

    return mapApiResult(
      apiClient.post<RegistrationImageUploadResponse>("/v1/auth/image", body, {
        ...options,
        auth: false,
        retryOnUnauthorized: false,
      }),
      (response) => response.profileImageUrl
    );
  },
};
