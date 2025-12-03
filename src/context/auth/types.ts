export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export type AuthAction =
  | { type: "SIGNUP"; payload: User }
  | { type: "LOGOUT" }
  | { type: "SET_USER_FROM_STORAGE"; payload: User | null };
