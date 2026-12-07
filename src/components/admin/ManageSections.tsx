
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  Pencil,
  BookOpen,
  Video,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";
import "../../styles/admin/ManageSections.css";

const supabase = createClient();

type Course = {
  id: string;
  title: string;
};

type Section = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  position: number;
};

function getErrorMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error
  ) {
    return String(error.message);
  }

  return "Something went wrong. Please try again.";
}

export default function ManageSections() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState("");

  const [sections, setSections] = useState<Section[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loadingSections, setLoadingSections] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load courses
  useEffect(() => {
    async function loadCourses() {
      setLoadingCourses(true);
      setError("");

      const { data, error } = await supabase
        .from("courses")
        .select("id, title")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("COURSE LOADING ERROR:", error);
        setError(error.message);
        setLoadingCourses(false);
        return;
      }

      const courseList = (data || []) as Course[];

      setCourses(courseList);

      if (courseList.length > 0) {
        setSelectedCourseId(courseList[0].id);
      }

      setLoadingCourses(false);
    }

    loadCourses();
  }, []);

  // Load sections
  const loadSections = useCallback(async (courseId: string) => {
    setLoadingSections(true);
    setError("");

    const { data, error } = await supabase
      .from("course_sections")
      .select("*")
      .eq("course_id", courseId)
      .order("position", { ascending: true });

    if (error) {
      console.error("SECTION LOADING ERROR:", error);
      setError(error.message);
      setSections([]);
    } else {
      setSections((data || []) as Section[]);
    }

    setLoadingSections(false);
  }, []);

  useEffect(() => {
    if (!selectedCourseId) {
      setSections([]);
      return;
    }

    loadSections(selectedCourseId);
  }, [selectedCourseId, loadSections]);

  // Add or update section
  const handleSaveSection = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!newTitle.trim()) {
      setError("Please enter a section title.");
      return;
    }

    if (!selectedCourseId) {
      setError("Please select a course.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      // Check browser authentication session
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      console.log("CURRENT SESSION:", session);
      console.log("SESSION ERROR:", sessionError);

      if (sessionError || !session) {
        throw new Error(
          "Your login session is missing or expired. Please log out and log in again."
        );
      }

      // Verify logged-in user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      console.log("CURRENT SUPABASE USER:", user);
      console.log("AUTH ERROR:", authError);

      if (authError || !user) {
        throw new Error(
          "Unable to verify your account. Please log in again."
        );
      }

      // Verify admin role
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      console.log("CURRENT USER PROFILE:", profile);
      console.log("PROFILE ERROR:", profileError);

      if (profileError) {
        throw new Error(
          "Unable to verify your admin role: " + profileError.message
        );
      }

      if (profile?.role !== "admin") {
        throw new Error(
          "Your account does not have admin permissions."
        );
      }

      // Update existing section
      if (editingId) {
        const { error: updateError } = await supabase
          .from("course_sections")
          .update({
            title: newTitle.trim(),
            description: newDescription.trim(),
          })
          .eq("id", editingId)
          .eq("course_id", selectedCourseId);

        if (updateError) throw updateError;
      } else {
        // Add new section
        const { error: insertError } = await supabase
          .from("course_sections")
          .insert({
            course_id: selectedCourseId,
            title: newTitle.trim(),
            description: newDescription.trim(),
            position: sections.length + 1,
          });

        if (insertError) throw insertError;
      }

      setNewTitle("");
      setNewDescription("");
      setEditingId(null);

      await loadSections(selectedCourseId);
    } catch (err: unknown) {
      console.error("SECTION SAVE ERROR:", err);
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  // Edit section
  const handleEdit = (section: Section) => {
    setEditingId(section.id);
    setNewTitle(section.title);
    setNewDescription(section.description || "");
    setError("");
  };

  // Delete section
  const handleDelete = async (id: string) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this section and its lessons?"
      )
    ) {
      return;
    }

    setError("");

    const { error } = await supabase
      .from("course_sections")
      .delete()
      .eq("id", id)
      .eq("course_id", selectedCourseId);

    if (error) {
      console.error("SECTION DELETE ERROR:", error);
      setError(error.message);
      return;
    }

    if (editingId === id) {
      setEditingId(null);
      setNewTitle("");
      setNewDescription("");
    }

    await loadSections(selectedCourseId);
  };

  return (
    <div className="manage-sections-page">
      <div className="manage-sections-heading">
        <div>
          <Link href="/admin/courses" className="sections-back">
            <ArrowLeft size={17} />
            Back to Courses
          </Link>

          <h1>Manage Sections</h1>
          <p>Organize your courses into learning sections.</p>
        </div>

        <div className="sections-heading-icon">
          <BookOpen size={26} />
        </div>
      </div>

      <div className="sections-layout">
        <section className="sections-main-card">
          <div className="sections-card-heading">
            <div>
              <h2>Course Curriculum</h2>
              <p>{sections.length} sections created</p>
            </div>

            <span className="sections-total">
              {sections.length}
            </span>
          </div>

          {loadingCourses || loadingSections ? (
            <div className="sections-empty">
              Loading sections...
            </div>
          ) : sections.length === 0 ? (
            <div className="sections-empty">
              <BookOpen size={35} />
              <h3>No sections yet</h3>
              <p>Create your first section using the form.</p>
            </div>
          ) : (
            <div className="sections-list">
              {sections.map((section, index) => (
                <div className="section-item" key={section.id}>
                  <div className="section-item-top">
                    <button
                      type="button"
                      className="section-expand"
                      onClick={() =>
                        setExpandedId(
                          expandedId === section.id
                            ? null
                            : section.id
                        )
                      }
                    >
                      {expandedId === section.id ? (
                        <ChevronUp size={19} />
                      ) : (
                        <ChevronDown size={19} />
                      )}
                    </button>

                    <div className="section-number">
                      {index + 1}
                    </div>

                    <div className="section-info">
                      <strong>{section.title}</strong>
                      <small>
                        Manage lessons inside Manage Course
                      </small>
                    </div>

                    <div className="section-actions">
                      <button
                        type="button"
                        aria-label="Edit section"
                        onClick={() => handleEdit(section)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        aria-label="Delete section"
                        onClick={() => handleDelete(section.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {expandedId === section.id && (
                    <div className="section-expanded-content">
                      <p>
                        {section.description ||
                          "No description added."}
                      </p>

                      <div className="section-no-lessons">
                        <Video size={20} />
                        <span>
                          Add lectures from the course manager.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="sections-form-card">
          <h2>
            {editingId ? "Edit Section" : "Add New Section"}
          </h2>

          <p>Create a new learning chapter.</p>

          <form onSubmit={handleSaveSection}>
            <div className="sections-field">
              <label>Select Course *</label>

              <select
                value={selectedCourseId}
                onChange={(e) => {
                  setSelectedCourseId(e.target.value);
                  setEditingId(null);
                  setNewTitle("");
                  setNewDescription("");
                  setExpandedId(null);
                  setError("");
                }}
                required
                disabled={loadingCourses || courses.length === 0}
              >
                <option value="">Select a course</option>

                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="sections-field">
              <label>Section Title *</label>

              <input
                type="text"
                placeholder="e.g. HTML Fundamentals"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>

            <div className="sections-field">
              <label>Description</label>

              <textarea
                rows={4}
                placeholder="Describe what students will learn..."
                value={newDescription}
                onChange={(e) =>
                  setNewDescription(e.target.value)
                }
              />
            </div>

            {error && (
              <p
                role="alert"
                style={{ color: "#dc2626", fontSize: "13px" }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="sections-save-btn"
              disabled={
                saving ||
                loadingCourses ||
                !selectedCourseId
              }
            >
              <Plus size={17} />

              {saving
                ? "Saving..."
                : editingId
                  ? "Update Section"
                  : "Add Section"}
            </button>

            {editingId && (
              <button
                type="button"
                className="sections-cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setNewTitle("");
                  setNewDescription("");
                  setError("");
                }}
              >
                Cancel Editing
              </button>
            )}

            {!loadingCourses && courses.length === 0 && (
              <p>No courses found. Create a course first.</p>
            )}
          </form>
        </aside>
      </div>
    </div>
  );
}
