import { useState } from "react";
import {
  Plug,
  Unplug,
  TestTube,
  Loader2,
  CheckCircle2,
  XCircle,
  Lock,
  Globe,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  connectService,
  disconnectService,
  testService,
} from "@/services/connections";
import type {
  ConnectionService,
  ConnectionStatus,
} from "@/types/connection";

interface ConnectionCardProps {
  config: {
    id: ConnectionService;
    name: string;
    description: string;
    credentialLabel: string;
    credentialPlaceholder: string;
    supportsUrl: boolean;
  };
  status: ConnectionStatus;
  onStatusChange: (status: ConnectionStatus) => void;
}

function formatLastConnected(iso: string | null) {
  if (!iso) return "Never connected";
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function ConnectionCard({
  config,
  status,
  onStatusChange,
}: ConnectionCardProps) {
  const [credential, setCredential] = useState("");
  const [url, setUrl] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);

  const handleConnect = async () => {
    if (!credential.trim()) {
      toast.error(`Please enter a ${config.credentialLabel}.`);
      return;
    }
    if (config.supportsUrl && !url.trim()) {
      toast.error("Please enter the Supabase project URL.");
      return;
    }

    setIsConnecting(true);
    try {
      const next = await connectService(config.id, {
        apiKey: config.id === "openrouter" ? credential.trim() : undefined,
        token:
          config.id === "hubspot" || config.id === "supabase"
            ? credential.trim()
            : undefined,
        url: config.supportsUrl ? url.trim() : undefined,
      });
      onStatusChange(next);
      toast.success(`${config.name} connected.`);
      setCredential("");
      setUrl("");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : `Failed to connect ${config.name}.`
      );
    } finally {
      setIsConnecting(false);
    }
  };

  const handleTest = async () => {
    setIsTesting(true);
    try {
      const result = await testService(config.id);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : `Failed to test ${config.name}.`
      );
    } finally {
      setIsTesting(false);
    }
  };

  const handleDisconnect = async () => {
    setIsDisconnecting(true);
    try {
      const next = await disconnectService(config.id);
      onStatusChange(next);
      toast.success(`${config.name} disconnected.`);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : `Failed to disconnect ${config.name}.`
      );
    } finally {
      setIsDisconnecting(false);
    }
  };

  return (
    <Card className="border-none shadow-sm rounded-2xl bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              {config.name}
            </CardTitle>
            <p className="text-xs text-slate-500 mt-1">{config.description}</p>
          </div>
          <Badge
            variant="secondary"
            className={
              status.connected
                ? "bg-emerald-100 text-emerald-700 font-medium"
                : "bg-slate-100 text-slate-600 font-medium"
            }
          >
            {status.connected ? (
              <>
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Connected
              </>
            ) : (
              <>
                <XCircle className="h-3 w-3 mr-1" />
                Not Connected
              </>
            )}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        {status.connected ? (
          <div className="rounded-xl bg-slate-50 p-3 flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-[#1e3a5f]/10 flex items-center justify-center">
              <Lock className="h-4 w-4 text-[#1e3a5f]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-900">
                Credentials stored securely
              </p>
              <p className="text-[10px] text-slate-500">
                {config.credentialLabel} is saved server-side and not shown here.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-slate-600">
                {config.credentialLabel}
              </Label>
              <Input
                type="password"
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
                placeholder={config.credentialPlaceholder}
                className="rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
              />
            </div>
            {config.supportsUrl && (
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Project URL
                </Label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://your-project.supabase.co"
                    className="pl-9 rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Last connected: {formatLastConnected(status.lastConnectedAt)}
          </p>
          <div className="flex items-center gap-2">
            {!status.connected && (
              <Button
                onClick={handleConnect}
                disabled={isConnecting}
                className="bg-[#1e3a5f] hover:bg-[#152a45] text-white rounded-xl"
                size="sm"
              >
                {isConnecting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Plug className="h-4 w-4 mr-1.5" />
                )}
                Connect
              </Button>
            )}
            {status.connected && (
              <>
                <Button
                  onClick={handleTest}
                  disabled={isTesting}
                  variant="outline"
                  className="rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50"
                  size="sm"
                >
                  {isTesting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <TestTube className="h-4 w-4 mr-1.5" />
                  )}
                  Test
                </Button>
                <Button
                  onClick={handleDisconnect}
                  disabled={isDisconnecting}
                  variant="outline"
                  className="rounded-xl border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                  size="sm"
                >
                  {isDisconnecting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Unplug className="h-4 w-4 mr-1.5" />
                  )}
                  Disconnect
                </Button>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
