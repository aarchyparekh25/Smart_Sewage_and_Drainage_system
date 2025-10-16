import { atom, selector, useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { apiFetch } from "../lib/api.js";

export const authState = atom({
  key: "authState",
  default: { user: null, token: localStorage.getItem("token") || null, loading: false, error: null },
});

export const isAuthenticatedState = selector({
  key: "isAuthenticatedState",
  get: ({ get }) => Boolean(get(authState).token && get(authState).user),
});

export function useAuth() {
  const [state, setState] = useRecoilState(authState);

  const login = async (email, password) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const res = await apiFetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Invalid credentials");
      const data = await res.json();
      localStorage.setItem("token", data.token);
      setState({ user: data.user, token: data.token, loading: false, error: null });
      return true;
    } catch (err) {
      setState((s) => ({ ...s, loading: false, error: err.message || "Login failed" }));
      return false;
    }
  };

  const register = async (name, email, password) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const res = await apiFetch("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Registration failed");
      }
      // After successful registration, auto-login for smooth UX
      const loginOk = await login(email, password);
      if (!loginOk) throw new Error("Auto login failed");
      return true;
    } catch (err) {
      setState((s) => ({ ...s, loading: false, error: err.message || "Registration failed" }));
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setState({ user: null, token: null, loading: false, error: null });
  };

  const fetchMe = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    setState((s) => ({ ...s, loading: true }));
    try {
      const res = await apiFetch("/auth/me");
      if (!res.ok) throw new Error("Unauthorized");
      const user = await res.json();
      setState({ user, token, loading: false, error: null });
    } catch (err) {
      localStorage.removeItem("token");
      setState({ user: null, token: null, loading: false, error: null });
    }
  };

  return { ...state, login, register, logout, fetchMe };
}

export function useIsAuthenticated() {
  return useRecoilValue(isAuthenticatedState);
}


