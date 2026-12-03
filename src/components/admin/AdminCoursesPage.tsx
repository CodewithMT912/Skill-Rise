
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  Eye,
  Layers,
} from "lucide-react";

import { createClient } from "@/lib/supabase";
import "../../styles/admin/AdminCoursesPage.css";

type Course = {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: string;
  instructor: string;
  thumbnail_url: string | null;
  status: "draft" | "published";
  created_at: string;
};

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  const fetchCourses = async () => {
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setCourses((data || []) as Course[]);
    } catch (err) {
      console.error("Courses loading error:", err);
      setError(
        err instanceof Error ? err.message : "Unable to load courses."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const deleteCourse = async (course: Course) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${course.title}"? Its sections and lessons will also be deleted.`
    );

    if (!confirmed) return;

    try {
      const supabase = createClient();

      const { error } = await supabase
        .from("courses")
        .delete()
        .eq("id", course.id);

      if (error) throw error;

      setCourses((current) =>
        current.filter((item) => item.id !== course.id)
      );

      alert("Course deleted successfully.");
    } catch (err) {
      console.error("Course deletion error:", err);
      alert(
        err instanceof Error ? err.message : "Unable to delete course."
      );
    }
  };

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.instructor.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || course.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="admin-courses-page">
      <div className="admin-courses-heading">
        <div>
          <span className="admin-courses-eyebrow">
            LEARNING MANAGEMENT
          </span>
          <h1>Course Management</h1>
          <p>Manage all your SkillRise learning courses.</p>
        </div>

        <Link
          href="/admin/courses/create"
          className="admin-courses-add-btn"
        >
          <Plus size={18} />
          Create Course
        </Link>
      </div>

      <div className="admin-courses-stats">
        <div className="admin-courses-stat">
          <div className="admin-courses-stat-icon blue">
            <BookOpen size={21} />
          </div>
          <div>
            <span>Total Courses</span>
            <strong>{courses.length}</strong>
          </div>
        </div>

        <div className="admin-courses-stat">
          <div className="admin-courses-stat-icon green">
            <Eye size={21} />
          </div>
          <div>
            <span>Published</span>
            <strong>
              {courses.filter((c) => c.status === "published").length}
            </strong>
          </div>
        </div>

        <div className="admin-courses-stat">
          <div className="admin-courses-stat-icon orange">
            <Pencil size={21} />
          </div>
          <div>
            <span>Drafts</span>
            <strong>
              {courses.filter((c) => c.status === "draft").length}
            </strong>
          </div>
        </div>
      </div>

      <div className="admin-courses-toolbar">
        <div className="admin-courses-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search courses or instructors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Filter courses"
        >
          <option value="all">All Courses</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
        </select>

        <button
          type="button"
          onClick={fetchCourses}
          className="admin-courses-refresh"
          disabled={loading}
          aria-label="Refresh courses"
        >
          <RefreshCw size={17} />
        </button>
      </div>

      {error && (
        <div className="admin-courses-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="admin-courses-empty">
          Loading courses...
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="admin-courses-empty">
          <BookOpen size={35} />
          <h3>No courses found</h3>
          <p>Create a course or try another search.</p>
        </div>
      ) : (
        <div className="admin-courses-grid">
          {filteredCourses.map((course) => (
            <article className="admin-course-card" key={course.id}>
              <div className="admin-course-image">
                {course.thumbnail_url ? (
                  <img
                    src={course.thumbnail_url}
                    alt={course.title}
                  />
                ) : (
                  <BookOpen size={35} />
                )}

                <span
                  className={`admin-course-status ${course.status}`}
                >
                  {course.status}
                </span>
              </div>

              <div className="admin-course-content">
                <span className="admin-course-category">
                  {course.category.replaceAll("-", " ")}
                </span>

                <h3>{course.title}</h3>

                <p>{course.description}</p>

                <div className="admin-course-meta">
                  <span>{course.instructor}</span>
                  <span>{course.level}</span>
                </div>

                <div className="admin-course-actions">
                  <Link
                    href={`/admin/courses/${course.slug}`}
                    className="admin-course-manage"
                  >
                    <Layers size={16} />
                    Manage Course
                  </Link>

                  <button
                    type="button"
                    onClick={() => deleteCourse(course)}
                    className="admin-course-delete"
                    aria-label={`Delete ${course.title}`}
                    title="Delete course"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
