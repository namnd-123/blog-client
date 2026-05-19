export type AuthAccessEntry =
  | string
  | {
      id?: string | number;
      name?: string;
      role?: string;
      key?: string;
      code?: string;
      slug?: string;
      title?: string;
    };

export type AuthUserResponse = {
  id: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  bio?: string | null;
  roles: AuthAccessEntry[];
  permissions: AuthAccessEntry[];
};

export type LoginInput = {
  appKey?: "client";
  email: string;
  password: string;
};

export type RegisterInput = {
  displayName: string;
  email: string;
  password: string;
  redirectTo?: string;
};

export type ForgotPasswordInput = {
  email: string;
  redirectTo?: string;
};

export type AuthSessionResponse = {
  access_token: string;
  refresh_token?: string;
  token_type?: string;
  expires_in?: number;
  expires_at?: number;
  user: AuthUserResponse;
};

export type RegisterResponse = {
  access_token?: string;
  refresh_token?: string;
  token_type?: string;
  expires_in?: number;
  expires_at?: number;
  user: AuthUserResponse | null;
  emailConfirmationRequired: boolean;
};

export type ProfileInput = {
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
};

export type ProfileStats = {
  articles: number;
  comments: number;
  likes: number;
  shares: number;
  views: number;
  byStatus: Record<string, number>;
};
