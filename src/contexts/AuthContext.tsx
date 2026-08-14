import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type UserRole = "manager" | "rep" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const MANAGER: User = {
  id: "user-manager",
  name: "Jordan Mitchell",
  email: "manager@salesflow.io",
  role: "manager",
};

const ADMIN: User = {
  id: "user-admin",
  name: "Alex Morgan",
  email: "admin@salesflow.io",
  role: "admin",
};

const SALES_REPS: User[] = [
  { id: "user-alex", name: "Alex Rivera", email: "alex.rivera@salesflow.io", role: "rep" },
  { id: "user-jordan-chen", name: "Jordan Chen", email: "jordan.chen@salesflow.io", role: "rep" },
  { id: "user-morgan", name: "Morgan Blake", email: "morgan.blake@salesflow.io", role: "rep" },
  { id: "user-taylor", name: "Taylor Brooks", email: "taylor.brooks@salesflow.io", role: "rep" },
  { id: "user-casey", name: "Casey Patel", email: "casey.patel@salesflow.io", role: "rep" },
  { id: "user-riley", name: "Riley Nguyen", email: "riley.nguyen@salesflow.io", role: "rep" },
  { id: "user-sam", name: "Sam Torres", email: "sam.torres@salesflow.io", role: "rep" },
  { id: "user-drew", name: "Drew Mitchell", email: "drew.mitchell@salesflow.io", role: "rep" },
];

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

function isValidUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    "email" in value &&
    "role" in value &&
    ((value as User).role === "manager" ||
      (value as User).role === "rep" ||
      (value as User).role === "admin")
  );
}

function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!isValidUser(parsed)) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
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

function seedAccounts() {
  const accounts = loadAccounts();
  let changed = false;

  if (!accounts[MANAGER.email]) {
    accounts[MANAGER.email] = { user: MANAGER, password: DUMMY_PASSWORD };
    changed = true;
  }

  if (!accounts[ADMIN.email]) {
    accounts[ADMIN.email] = { user: ADMIN, password: DUMMY_PASSWORD };
    changed = true;
  }

  SALES_REPS.forEach((rep) => {
    if (!accounts[rep.email]) {
      accounts[rep.email] = { user: rep, password: DUMMY_PASSWORD };
      changed = true;
    }
  });

  if (changed) {
    saveAccounts(accounts);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    seedAccounts();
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
      role: "manager",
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

export function getSalespersonForUser(user: User | null): string | null {
  if (!user) return null;
  return user.role === "rep" ? user.name : null;
}