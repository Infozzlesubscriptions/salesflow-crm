import { useState } from "react";
import {
  Bell,
  Mail,
  Shield,
  User,
  Users,
  Palette,
  Download,
  Save,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { AppShell } from "@/components/layout/AppShell";

function SettingRow({
  icon: Icon,
  title,
  description,
  control,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
          <Icon className="h-4 w-4 text-[#1e3a5f]" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        </div>
      </div>
      <div className="pt-0.5">{control}</div>
    </div>
  );
}

export default function Settings() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [lowScoreAlerts, setLowScoreAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [autoTranscribe, setAutoTranscribe] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirmation do not match.");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }
    toast.success("Password updated successfully.");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <AppShell>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1e3a5f]">
            Settings
          </h1>
          <p className="text-sm md:text-base text-slate-500 mt-1">
            Manage your CRM preferences and team configuration.
          </p>
        </div>

        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardHeader className="pb-0">
            <CardTitle className="text-base font-semibold text-[#1e3a5f] flex items-center gap-2">
              <User className="h-4 w-4" />
              Manager Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Full name
                </Label>
                <Input
                  defaultValue="Jordan Mitchell"
                  className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Work email
                </Label>
                <Input
                  defaultValue="jordan@salesflow.io"
                  type="email"
                  className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Role
                </Label>
                <Input
                  defaultValue="Sales Manager"
                  disabled
                  className="rounded-xl border-slate-200 bg-slate-50"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Team
                </Label>
                <Input
                  defaultValue="North America Enterprise"
                  className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardHeader className="pb-0">
            <CardTitle className="text-base font-semibold text-[#1e3a5f] flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <SettingRow
              icon={Mail}
              title="Email alerts"
              description="Receive an email when a call is flagged for review."
              control={
                <Switch
                  checked={emailAlerts}
                  onCheckedChange={setEmailAlerts}
                />
              }
            />
            <Separator />
            <SettingRow
              icon={Users}
              title="Low-score call alerts"
              description="Notify me when a rep scores below 60 on any call."
              control={
                <Switch
                  checked={lowScoreAlerts}
                  onCheckedChange={setLowScoreAlerts}
                />
              }
            />
            <Separator />
            <SettingRow
              icon={Download}
              title="Weekly digest"
              description="Send a summary of team performance every Monday."
              control={
                <Switch
                  checked={weeklyDigest}
                  onCheckedChange={setWeeklyDigest}
                />
              }
            />
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardHeader className="pb-0">
            <CardTitle className="text-base font-semibold text-[#1e3a5f] flex items-center gap-2">
              <Palette className="h-4 w-4" />
              Call Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <SettingRow
              icon={Shield}
              title="Auto-transcribe new calls"
              description="Generate transcripts automatically after each recorded call."
              control={
                <Switch
                  checked={autoTranscribe}
                  onCheckedChange={setAutoTranscribe}
                />
              }
            />
            <Separator />
            <SettingRow
              icon={User}
              title="Require two-factor authentication"
              description="Enforce 2FA for all manager and rep accounts."
              control={
                <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
              }
            />
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardHeader className="pb-0">
            <CardTitle className="text-base font-semibold text-[#1e3a5f] flex items-center gap-2">
              <Lock className="h-4 w-4" />
              Change Password
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Current password
                </Label>
                <Input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  New password
                </Label>
                <Input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Confirm new password
                </Label>
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Button
                onClick={handleChangePassword}
                variant="outline"
                className="rounded-xl border-[#1e3a5f] text-[#1e3a5f] hover:bg-[#1e3a5f]/5"
              >
                <Lock className="h-4 w-4 mr-2" />
                Update Password
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button className="bg-[#1e3a5f] hover:bg-[#152a45] text-white rounded-xl px-6">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
