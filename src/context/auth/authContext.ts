import { createContext } from "react";
import type { AuthState, AuthAction } from "./types";

export const initialAuthState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
};

export const AuthContext = createContext<{
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
}>({
  state: initialAuthState,
  dispatch: () => {},
});
