
"use client";

import { useState } from "react";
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
import "../../styles/admin/ManageSections.css";

type Section = {
  id: number;
  title: string;
  description: string;
};

export default function ManageSections() {
  const [sections, setSections] = useState<Section[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const handleSaveSection = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!newTitle.trim()) return;

    if (editingId !== null) {
      setSections((previous) =>
        previous.map((section) =>
          section.id === editingId
            ? {
                ...section,
                title: newTitle.trim(),
                description: newDescription.trim(),
              }
            : section
        )
      );
      setEditingId(null);
    } else {
      setSections((previous) => [
        ...previous,
        {
          id: Date.now(),
          title: newTitle.trim(),
          description: newDescription.trim(),
        },
      ]);
    }

    setNewTitle("");
    setNewDescription("");
  };

  const handleEdit = (section: Section) => {
    setEditingId(section.id);
    setNewTitle(section.title);
    setNewDescription(section.description);
  };

  const handleDelete = (id: number) => {
    if (!window.confirm("Are you sure you want to delete this section?")) {
      return;
    }

    setSections((previous) =>
      previous.filter((section) => section.id !== id)
    );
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
          <p>Organize your course into learning sections.</p>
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

          {sections.length === 0 ? (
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
                          expandedId === section.id ? null : section.id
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
                      <small>0 lessons</small>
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
                        {section.description || "No description added."}
                      </p>

                      <div className="section-no-lessons">
                        <Video size={20} />
                        <span>No lessons added yet.</span>
                      </div>

                      <Link
                        href={`/admin/lessons?section=${section.id}`}
                        className="section-add-lesson"
                      >
                        <Plus size={15} />
                        Add Lesson
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="sections-form-card">
          <h2>
            {editingId !== null ? "Edit Section" : "Add New Section"}
          </h2>

          <p>Create a new learning chapter.</p>

          <form onSubmit={handleSaveSection}>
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
                onChange={(e) => setNewDescription(e.target.value)}
              />
            </div>

            <button type="submit" className="sections-save-btn">
              <Plus size={17} />
              {editingId !== null ? "Update Section" : "Add Section"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="sections-cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setNewTitle("");
                  setNewDescription("");
                }}
              >
                Cancel Editing
              </button>
            )}
          </form>
        </aside>
      </div>
    </div>
  );
}
