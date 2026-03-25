import { createContext, useContext, useState, ReactNode } from "react";
import { loginApi, verifyLoginOtpApi } from "@/api/auth/login";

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
  login: (email: string, password: string) => Promise<boolean>;
  verifyOtp: (otp: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  otpPending: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [otpPending, setOtpPending] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [email, setEmail] = useState("");

  // 🔥 LOGIN → CALL BACKEND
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

  // 🔥 VERIFY OTP → CALL BACKEND
  const verifyOtp = async (otp: string) => {
    try {
      const res = await verifyLoginOtpApi(email, otp);

      // 🔥 map backend user → frontend model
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

  const logout = () => {
    setIsAuthenticated(false);
    setOtpPending(false);
    setUser(null);
    setEmail("");
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        verifyOtp,
        logout,
        updateProfile,
        otpPending,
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