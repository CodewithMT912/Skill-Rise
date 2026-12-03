
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AnalyticsDashboard from "@/components/admin/AnalyticsDashboard";

export default function AnalyticsPage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <AdminSidebar />

      <main style={{ flex: 1, minWidth: 0 }}>
        <AdminHeader />
        <AnalyticsDashboard />
      </main>
    </div>
  );
}
