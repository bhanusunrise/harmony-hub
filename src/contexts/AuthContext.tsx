import { createContext, useContext, useState, ReactNode } from "react";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "admin" | "manager" | "staff";
  department: string;
  phone: string;
  joinDate: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserProfile | null;
  login: (email: string, password: string) => boolean;
  verifyOtp: (otp: string) => boolean;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  otpPending: boolean;
}

const mockUser: UserProfile = {
  id: "USR-01",
  name: "Marcus Chen",
  email: "marcus.chen@hardwareops.com",
  avatar: "",
  role: "admin",
  department: "Operations",
  phone: "+1 (555) 234-5678",
  joinDate: "2023-06-15",
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [otpPending, setOtpPending] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);

  const login = (email: string, _password: string) => {
    if (email) {
      setOtpPending(true);
      return true;
    }
    return false;
  };

  const verifyOtp = (otp: string) => {
    if (otp.length === 6) {
      setOtpPending(false);
      setIsAuthenticated(true);
      setUser(mockUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setOtpPending(false);
    setUser(null);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, verifyOtp, logout, updateProfile, otpPending }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
