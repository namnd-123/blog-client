export type ID = string | number;

export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type ThemeMode = "light" | "dark";

export type User = {
  id?: string;
  name: string;
  email: string;
  avatarUrl?: string | null;
  bio?: string | null;
  roles?: string[];
  permissions?: string[];
};
