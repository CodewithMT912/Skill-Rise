


import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminCoursesPage from "@/components/admin/AdminCoursesPage";

export default function AdminCoursesPageRoute() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <AdminSidebar />

      <main style={{ flex: 1, minWidth: 0 }}>
        <AdminHeader />
        <AdminCoursesPage />
      </main>
    </div>
  );
}
