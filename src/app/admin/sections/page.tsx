
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import ManageSections from "@/components/admin/ManageSections";

export default function AdminSectionsPage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <AdminSidebar />

      <main style={{ flex: 1, minWidth: 0 }}>
        <AdminHeader />
        <ManageSections />
      </main>
    </div>
  );
}
