import type { AuthState, AuthAction } from "./types";

export const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "SIGNUP":
      localStorage.setItem("velurie_user", JSON.stringify(action.payload));
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };

    case "SET_USER_FROM_STORAGE":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
      };

    case "LOGOUT":
      localStorage.removeItem("velurie_user");
      return { user: null, isAuthenticated: false, loading: false };

    default:
      return state;
  }
};
