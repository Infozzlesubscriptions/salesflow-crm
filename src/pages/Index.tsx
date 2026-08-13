import Dashboard from "./Dashboard";
import RepDashboard from "./RepDashboard";
import { useAuth } from "@/contexts/AuthContext";

export default function Index() {
  const { user } = useAuth();

  if (user?.role === "rep") {
    return <RepDashboard />;
  }

  return <Dashboard />;
}
