import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, TrendingUp, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

function PasswordInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="rounded-xl border-slate-200 pr-10 focus-visible:ring-[#1e3a5f]"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin");

  const [signInEmail, setSignInEmail] = useState("manager@salesflow.io");
  const [signInPassword, setSignInPassword] = useState("password123");
  const [signInLoading, setSignInLoading] = useState(false);

  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpLoading, setSignUpLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignInLoading(true);
    const result = await login(signInEmail, signInPassword);
    setSignInLoading(false);
    if (result.success) {
      toast.success("Signed in successfully.");
      navigate("/", { replace: true });
    } else {
      toast.error(result.error || "Sign in failed.");
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signUpPassword.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    setSignUpLoading(true);
    const result = await signup(signUpName, signUpEmail, signUpPassword);
    setSignUpLoading(false);
    if (result.success) {
      toast.success("Account created. Welcome to SalesFlow!");
      navigate("/", { replace: true });
    } else {
      toast.error(result.error || "Sign up failed.");
    }
  };

  const fillDummyCredentials = () => {
    setSignInEmail("manager@salesflow.io");
    setSignInPassword("password123");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-[#1e3a5f] flex items-center justify-center shadow-sm">
            <TrendingUp className="h-6 w-6 text-white" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-[#1e3a5f]">SalesFlow</span>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Sales CRM
            </span>
          </div>
        </div>

        <Card className="border-none shadow-lg rounded-2xl bg-white">
          <CardHeader className="pb-2 text-center">
            <CardTitle className="text-xl font-bold text-[#1e3a5f]">
              Welcome back
            </CardTitle>
            <p className="text-sm text-slate-500">
              Sign in to review calls and coach your team.
            </p>
          </CardHeader>
          <CardContent className="pt-4">
            <Tabs
              value={activeTab}
              onValueChange={(v) => setActiveTab(v as "signin" | "signup")}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2 rounded-xl bg-slate-100 mb-5">
                <TabsTrigger
                  value="signin"
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#1e3a5f] data-[state=active]:shadow-sm text-sm font-medium"
                >
                  Sign In
                </TabsTrigger>
                <TabsTrigger
                  value="signup"
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#1e3a5f] data-[state=active]:shadow-sm text-sm font-medium"
                >
                  Sign Up
                </TabsTrigger>
              </TabsList>

              <TabsContent value="signin">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-slate-600">
                      Work email
                    </Label>
                    <Input
                      type="email"
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      required
                      className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-slate-600">
                      Password
                    </Label>
                    <PasswordInput
                      value={signInPassword}
                      onChange={setSignInPassword}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={signInLoading}
                    className="w-full bg-[#1e3a5f] hover:bg-[#152a45] text-white rounded-xl h-11"
                  >
                    {signInLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                </form>

                <div className="mt-5 rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-700 mb-2">
                      Manager dummy account
                    </p>
                    <div className="space-y-1 text-xs text-slate-600">
                      <p>
                        <span className="font-medium">Email:</span>{" "}
                        manager@salesflow.io
                      </p>
                      <p>
                        <span className="font-medium">Password:</span>{" "}
                        password123
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={fillDummyCredentials}
                      className="mt-2 h-8 text-xs text-[#1e3a5f] hover:bg-[#1e3a5f]/10 px-2"
                    >
                      Fill manager credentials
                    </Button>
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <p className="text-xs font-semibold text-slate-700 mb-2">
                      Sales Rep dummy account
                    </p>
                    <div className="space-y-1 text-xs text-slate-600">
                      <p>
                        <span className="font-medium">Email:</span>{" "}
                        alex.rivera@salesflow.io
                      </p>
                      <p>
                        <span className="font-medium">Password:</span>{" "}
                        password123
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSignInEmail("alex.rivera@salesflow.io");
                        setSignInPassword("password123");
                      }}
                      className="mt-2 h-8 text-xs text-[#1e3a5f] hover:bg-[#1e3a5f]/10 px-2"
                    >
                      Fill rep credentials
                    </Button>
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <p className="text-xs font-semibold text-slate-700 mb-2">
                      Admin dummy account
                    </p>
                    <div className="space-y-1 text-xs text-slate-600">
                      <p>
                        <span className="font-medium">Email:</span>{" "}
                        admin@salesflow.io
                      </p>
                      <p>
                        <span className="font-medium">Password:</span>{" "}
                        password123
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSignInEmail("admin@salesflow.io");
                        setSignInPassword("password123");
                      }}
                      className="mt-2 h-8 text-xs text-[#1e3a5f] hover:bg-[#1e3a5f]/10 px-2"
                    >
                      Fill admin credentials
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-slate-600">
                      Full name
                    </Label>
                    <Input
                      value={signUpName}
                      onChange={(e) => setSignUpName(e.target.value)}
                      required
                      placeholder="Jordan Mitchell"
                      className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-slate-600">
                      Work email
                    </Label>
                    <Input
                      type="email"
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      required
                      className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-slate-600">
                      Password
                    </Label>
                    <PasswordInput
                      value={signUpPassword}
                      onChange={setSignUpPassword}
                      placeholder="At least 8 characters"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={signUpLoading}
                    className="w-full bg-[#1e3a5f] hover:bg-[#152a45] text-white rounded-xl h-11"
                  >
                    {signUpLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-400">
          Demo mode — all data is stored locally in your browser.
        </p>
      </div>
    </div>
  );
}
