import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CoursesPage from "@/components/courses/CoursesPage";

export default function Page() {
  return (
    <>
      <Navbar />
      <CoursesPage />
      <Footer />
    </>
  );
}