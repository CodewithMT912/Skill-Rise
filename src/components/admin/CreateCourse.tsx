
"use client";

import { useState } from "react";
import { BookOpen, ArrowLeft, Save, Send, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "../../styles/admin/CreateCourse.css";
import { createClient } from "@/lib/supabase";

export default function CreateCourse() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [instructor, setInstructor] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [status, setStatus] = useState("draft");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error("Please log in again before creating a course.");
      }

      const slug = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      const { error } = await supabase.from("courses").insert({
        title: title.trim(),
        slug,
        description: description.trim(),
        category,
        level,
        instructor: instructor.trim(),
        thumbnail_url: thumbnail.trim() || null,
        status,
        created_by: user.id,
      });

      if (error) {
        if (error.code === "23505") {
          throw new Error(
            "A course with this URL already exists. Please change the title."
          );
        }

        throw error;
      }

      alert(
        status === "published"
          ? "Course published successfully!"
          : "Course saved as a draft successfully!"
      );

      router.push("/admin");
      router.refresh();
    } catch (error) {
      console.error("Course creation error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving the course."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-course-page">
      <div className="create-course-heading">
        <div>
          <Link href="/admin" className="create-course-back">
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <h1>Create New Course</h1>
          <p>Set up a new learning experience for your students.</p>
        </div>

        <div className="create-course-icon">
          <BookOpen size={27} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="create-course-form">
        <section className="create-course-card">
          <div className="create-course-card-heading">
            <h2>Course Information</h2>
            <p>Provide the main details of your course.</p>
          </div>

          <div className="create-course-field">
            <label>Course Title *</label>
            <input
              type="text"
              placeholder="e.g. Complete Web Development"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="create-course-field">
            <label>Course Description *</label>
            <textarea
              rows={5}
              placeholder="Explain what students will learn in this course..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="create-course-two-columns">
            <div className="create-course-field">
              <label>Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select category</option>
                <option value="web-development">Web Development</option>
                <option value="programming">Programming</option>
                <option value="graphic-design">Graphic Design</option>
                <option value="digital-marketing">Digital Marketing</option>
                <option value="business">Business</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="create-course-field">
              <label>Difficulty Level *</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="create-course-field">
            <label>Instructor Name *</label>
            <input
              type="text"
              placeholder="Enter instructor name"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
              required
            />
          </div>

          <div className="create-course-field">
            <label>Course Thumbnail URL</label>
            <input
              type="url"
              placeholder="https://example.com/course-image.jpg"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
            />
            <small>Optional. Add a public image URL.</small>
          </div>
        </section>

        <section className="create-course-card">
          <div className="create-course-card-heading">
            <h2>Publishing Settings</h2>
            <p>Choose how you want to save your course.</p>
          </div>

          <div className="create-course-field">
            <label>Course Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="draft">Save as Draft</option>
              <option value="published">Publish Course</option>
            </select>
          </div>

          <div className="create-course-note">
            <strong>What's next?</strong>
            <p>
              After creating the course, you'll be able to add
              sections and individual video lessons.
            </p>
          </div>
        </section>

        <div className="create-course-actions">
          <Link href="/admin" className="create-course-cancel">
            Cancel
          </Link>

          <button
            type="submit"
            className="create-course-submit"
            disabled={loading}
          >
            {loading ? (
              <Loader2 size={17} className="animate-spin" />
            ) : status === "published" ? (
              <Send size={17} />
            ) : (
              <Save size={17} />
            )}

            {loading
              ? "Saving..."
              : status === "published"
                ? "Publish Course"
                : "Save Course"}
          </button>
        </div>
      </form>
    </div>
  );
}
