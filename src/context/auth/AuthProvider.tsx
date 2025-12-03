import { useReducer, useEffect } from "react";
import type { ReactNode } from "react";
import { AuthContext, initialAuthState } from "./authContext";
import { authReducer } from "./authReducer";
import type { User } from "./types";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  useEffect(() => {
    const saved = localStorage.getItem("velurie_user");
    if (saved) {
      const user: User = JSON.parse(saved);
      dispatch({ type: "SET_USER_FROM_STORAGE", payload: user });
    }
  }, []);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};
