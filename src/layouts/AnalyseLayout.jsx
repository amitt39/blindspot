import DashboardLayout from "./DashboardLayout";
import PublicLayout from "./PublicLayout";

export default function AnalyseLayout() {
  const isAuthenticated = false;
  return isAuthenticated ? <DashboardLayout /> : <PublicLayout />;
}
