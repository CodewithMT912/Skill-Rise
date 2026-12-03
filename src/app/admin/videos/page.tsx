
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AddVideo from "@/components/admin/AddVideo";

export default function AdminVideosPage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <AdminSidebar />

      <main style={{ flex: 1, minWidth: 0 }}>
        <AdminHeader />
        <AddVideo />
      </main>
    </div>
  );
}
