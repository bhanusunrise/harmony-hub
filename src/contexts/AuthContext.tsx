import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { loginApi, verifyLoginOtpApi } from "@/api/auth/login";
import { apiClient, setAccessToken as setApiToken } from "@/api/client";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "admin" | "cashier";
  department: string;
  phone: string;
  joinDate: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserProfile | null;
  accessToken: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  verifyOtp: (otp: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => void;
  otpPending: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [otpPending, setOtpPending] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  // 🔐 Sync token to API client
  const syncToken = (token: string | null) => {
    setAccessTokenState(token);
    setApiToken(token);
  };

  // 🔄 REFRESH SESSION (AUTO LOGIN)
  const refreshSession = async () => {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });

    if (!res.ok) throw new Error("Refresh failed");

    const data = await res.json();
    const newToken = data.accessToken;

    // 🔐 store token
    syncToken(newToken);

    // 🔥 fetch user profile
    const userRes = await apiClient("/users/me");

    const mappedUser: UserProfile = {
      id: String(userRes.id),
      name: userRes.name,
      email: userRes.email,
      avatar: "",
      role: userRes.role,
      department: "",
      phone: "",
      joinDate: new Date().toISOString().split("T")[0],
    };

    setUser(mappedUser);
    setIsAuthenticated(true);

  } catch (err) {
    syncToken(null);
    setIsAuthenticated(false);
    setUser(null);
  } finally {
    setLoading(false);
  }
};

  // 🔥 RUN ON APP START
  useEffect(() => {
    refreshSession();
  }, []);

  // 🔥 LOGIN → STEP 1
  const login = async (emailInput: string, password: string) => {
    try {
      await loginApi(emailInput, password);

      setEmail(emailInput);
      setOtpPending(true);

      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  // 🔥 VERIFY OTP → STEP 2 (GET TOKENS)
  const verifyOtp = async (otp: string) => {
    try {
      const res = await verifyLoginOtpApi(email, otp);

      // 🔐 STORE TOKEN (VERY IMPORTANT)
      syncToken(res.accessToken);

      const mappedUser: UserProfile = {
        id: String(res.user.id),
        name: res.user.name,
        email: res.user.email,
        avatar: "",
        role: res.user.role,
        department: "",
        phone: "",
        joinDate: new Date().toISOString().split("T")[0],
      };

      setUser(mappedUser);
      setIsAuthenticated(true);
      setOtpPending(false);

      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  // 🚪 LOGOUT
  const logout = async () => {
    try {
      await apiClient("/auth/logout", { method: "POST" });
    } catch (err) {
      console.error(err);
    }

    syncToken(null);
    setIsAuthenticated(false);
    setOtpPending(false);
    setUser(null);
    setEmail("");
  };

  // 🔄 UPDATE PROFILE
  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        accessToken,
        login,
        verifyOtp,
        logout,
        updateProfile,
        otpPending,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}