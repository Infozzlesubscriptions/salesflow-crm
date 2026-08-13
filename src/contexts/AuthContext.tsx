import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const DUMMY_USER: User = {
  id: "user-1",
  name: "Jordan Mitchell",
  email: "manager@salesflow.io",
};

const DUMMY_PASSWORD = "password123";
const ACCOUNTS_KEY = "salesflow_accounts";
const SESSION_KEY = "salesflow_session";

function loadAccounts(): Record<string, { user: User; password: string }> {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAccounts(accounts: Record<string, { user: User; password: string }>) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(user: User | null) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const accounts = loadAccounts();
    if (!accounts[DUMMY_USER.email]) {
      accounts[DUMMY_USER.email] = { user: DUMMY_USER, password: DUMMY_PASSWORD };
      saveAccounts(accounts);
    }
    setUser(loadSession());
    setIsLoading(false);
  }, []);

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const accounts = loadAccounts();
    const account = accounts[email.toLowerCase().trim()];
    if (!account) {
      return { success: false, error: "No account found with that email." };
    }
    if (account.password !== password) {
      return { success: false, error: "Incorrect password." };
    }
    setUser(account.user);
    saveSession(account.user);
    return { success: true };
  };

  const signup = async (
    name: string,
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const normalizedEmail = email.toLowerCase().trim();
    const accounts = loadAccounts();
    if (accounts[normalizedEmail]) {
      return { success: false, error: "An account with that email already exists." };
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
    };
    accounts[normalizedEmail] = { user: newUser, password };
    saveAccounts(accounts);
    setUser(newUser);
    saveSession(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    saveSession(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
