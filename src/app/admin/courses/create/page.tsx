
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import CreateCourse from "@/components/admin/CreateCourse";

export default function CreateCoursePage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <AdminSidebar />

      <main style={{ flex: 1, minWidth: 0 }}>
        <AdminHeader />
        <CreateCourse />
      </main>
    </div>
  );
}
